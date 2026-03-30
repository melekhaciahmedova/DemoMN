using System;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using Microsoft.Extensions.DependencyInjection;
using DemoMN.Domain.Common;
using DemoMN.Application.Common.Interfaces.Services;
using DemoMN.Domain.Entities;

namespace DemoMN.Infrastructure.Persistence.Db
{
    public class DemoMNDbContext : DbContext
    {
        private readonly IServiceProvider? _serviceProvider;
        private bool _isExecutingTriggers;
        public DemoMNDbContext(DbContextOptions<DemoMNDbContext> options, IServiceProvider serviceProvider) : base(options)
        {
            _serviceProvider = serviceProvider;
        }

        public override int SaveChanges()
        {
            ConvertDatesToUtc();
            if (_isExecutingTriggers)
                return base.SaveChanges();
            var pendingTriggers = CapturePendingTriggers();
            var result = base.SaveChanges();
            try
            {
                _isExecutingTriggers = true;
                ExecuteTriggersAfterSave(pendingTriggers);
            }
            finally
            {
                _isExecutingTriggers = false;
            }

            return result;
        }

        public override async Task<int> SaveChangesAsync(CancellationToken cancellationToken = default)
        {
            ConvertDatesToUtc();
            if (_isExecutingTriggers)
                return await base.SaveChangesAsync(cancellationToken);
            var pendingTriggers = CapturePendingTriggers();
            var result = await base.SaveChangesAsync(cancellationToken);
            try
            {
                _isExecutingTriggers = true;
                await ExecuteTriggersAfterSaveAsync(pendingTriggers, cancellationToken);
            }
            finally
            {
                _isExecutingTriggers = false;
            }

            return result;
        }

        private List<(string EntityName, string EventType, object Entity, EntityEntry Entry)> CapturePendingTriggers()
        {
            var pending = new List<(string, string, object, EntityEntry)>();
            foreach (var entry in ChangeTracker.Entries())
            {
                if (entry.Entity is BaseEntity && entry.State != EntityState.Unchanged)
                {
                    var entityName = entry.Entity.GetType().Name;
                    var eventType = entry.State switch
                    {
                        EntityState.Added => "INSERT",
                        EntityState.Modified => "UPDATE",
                        EntityState.Deleted => "DELETE",
                        _ => ""
                    };
                    if (!string.IsNullOrEmpty(eventType))
                        pending.Add((entityName, eventType, entry.Entity, entry));
                }
            }

            return pending;
        }

        private void ExecuteTriggersAfterSave(List<(string EntityName, string EventType, object Entity, EntityEntry Entry)> pendingTriggers)
        {
            if (_serviceProvider == null || pendingTriggers.Count == 0)
                return;
            var triggerService = _serviceProvider.GetService(typeof(ITriggerExecutionService)) as ITriggerExecutionService;
            if (triggerService == null)
                return;
            foreach (var(entityName, eventType, entity, entry)in pendingTriggers)
            {
                triggerService.ExecuteTriggersAsync(entityName, eventType, entity, entry, CancellationToken.None).GetAwaiter().GetResult();
            }
        }

        private async Task ExecuteTriggersAfterSaveAsync(List<(string EntityName, string EventType, object Entity, EntityEntry Entry)> pendingTriggers, CancellationToken cancellationToken)
        {
            if (_serviceProvider == null || pendingTriggers.Count == 0)
                return;
            var triggerService = _serviceProvider.GetService(typeof(ITriggerExecutionService)) as ITriggerExecutionService;
            if (triggerService == null)
                return;
            foreach (var(entityName, eventType, entity, entry)in pendingTriggers)
            {
                await triggerService.ExecuteTriggersAsync(entityName, eventType, entity, entry, cancellationToken);
            }
        }

        private void ConvertDatesToUtc()
        {
            TimeZoneInfo bakuTz;
            try
            {
                bakuTz = TimeZoneInfo.FindSystemTimeZoneById("Azerbaijan Standard Time");
            }
            catch
            {
                bakuTz = TimeZoneInfo.FindSystemTimeZoneById("Asia/Baku");
            }

            foreach (var entry in ChangeTracker.Entries())
            {
                if (entry.State is EntityState.Added or EntityState.Modified)
                {
                    foreach (var prop in entry.Properties)
                    {
                        // DateTime
                        if (prop.Metadata.ClrType == typeof(DateTime))
                        {
                            if (prop.CurrentValue is DateTime dt && dt != default && dt.Kind != DateTimeKind.Utc)
                            {
                                // Sənin qaydan: app Bakı vaxtı ilə işləyir
                                // Unspecified/Local gələnləri Bakı kimi qəbul edib UTC-yə çeviririk
                                var bakuLocal = DateTime.SpecifyKind(dt, DateTimeKind.Unspecified);
                                prop.CurrentValue = TimeZoneInfo.ConvertTimeToUtc(bakuLocal, bakuTz);
                            }
                        }

                        // DateTime? (nullable)
                        if (prop.Metadata.ClrType == typeof(DateTime? ))
                        {
                            if (prop.CurrentValue is DateTime ndt && ndt != default && ndt.Kind != DateTimeKind.Utc)
                            {
                                var bakuLocal = DateTime.SpecifyKind(ndt, DateTimeKind.Unspecified);
                                prop.CurrentValue = TimeZoneInfo.ConvertTimeToUtc(bakuLocal, bakuTz);
                            }
                        }

                        // DateTimeOffset (əgər səndə varsa, +04:00 gəlirsə error verirdi)
                        if (prop.Metadata.ClrType == typeof(DateTimeOffset))
                        {
                            if (prop.CurrentValue is DateTimeOffset dto && dto != default)
                                prop.CurrentValue = dto.ToUniversalTime();
                        }

                        if (prop.Metadata.ClrType == typeof(DateTimeOffset? ))
                        {
                            if (prop.CurrentValue is DateTimeOffset ndto && ndto != default)
                                prop.CurrentValue = ndto.ToUniversalTime();
                        }
                    }
                }
            }
        }

        public DbSet<MesuliyyetRolu> MesuliyyetRolus => Set<MesuliyyetRolu>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<KontragentinNovu>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<Nov>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<HesabinNovu>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<KesrDereceSayi>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<Cins>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<FerqlerNovu>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<MuhasibatUcotundaHesablamaUsulu>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<VegiUcotundaDovrilik>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<Dovrilik>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<BolusdurmeBazasi>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<TeskilatiHuquqiFormalar>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<FealiyyetNovu>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<HerbiUcotKateqoriyasi>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<Mexaric>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<Medaxil>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<MelumatMenbeyi>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<MesuliyyetRolu>(entity =>
            {
                entity.Property(x => x.Id);
                entity.Property(x => x.Value).IsRequired();
            });
            modelBuilder.Entity<MesuliyyetRolu>().HasData(MesuliyyetRoluData.MesuliyyetRolus);
            modelBuilder.Entity<MelumatMenbeyi>().HasData(MelumatMenbeyiData.MelumatMenbeyis);
            modelBuilder.Entity<Medaxil>().HasData(MedaxilData.Medaxils);
            modelBuilder.Entity<Mexaric>().HasData(MexaricData.Mexarics);
            modelBuilder.Entity<HerbiUcotKateqoriyasi>().HasData(HerbiUcotKateqoriyasiData.HerbiUcotKateqoriyasis);
            modelBuilder.Entity<FealiyyetNovu>().HasData(FealiyyetNovuData.FealiyyetNovus);
            modelBuilder.Entity<TeskilatiHuquqiFormalar>().HasData(TeskilatiHuquqiFormalarData.TeskilatiHuquqiFormalars);
            modelBuilder.Entity<BolusdurmeBazasi>().HasData(BolusdurmeBazasiData.BolusdurmeBazasis);
            modelBuilder.Entity<Dovrilik>().HasData(DovrilikData.Dovriliks);
            modelBuilder.Entity<VegiUcotundaDovrilik>().HasData(VegiUcotundaDovrilikData.VegiUcotundaDovriliks);
            modelBuilder.Entity<MuhasibatUcotundaHesablamaUsulu>().HasData(MuhasibatUcotundaHesablamaUsuluData.MuhasibatUcotundaHesablamaUsulus);
            modelBuilder.Entity<FerqlerNovu>().HasData(FerqlerNovuData.FerqlerNovus);
            modelBuilder.Entity<Cins>().HasData(CinsData.Cinses);
            modelBuilder.Entity<KesrDereceSayi>().HasData(KesrDereceSayiData.KesrDereceSayis);
            modelBuilder.Entity<HesabinNovu>().HasData(HesabinNovuData.HesabinNovus);
            modelBuilder.Entity<Nov>().HasData(NovData.Novs);
            modelBuilder.Entity<KontragentinNovu>().HasData(KontragentinNovuData.KontragentinNovus);
            modelBuilder.Entity<Fond_>(entity =>
            {
                entity.Property(x => x.Kod);
                entity.Property(x => x.Adi);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Fond_>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Funksionaltesnifatmaddesi_>(entity =>
            {
                entity.Property(x => x.Madde);
                entity.Property(x => x.Budceseviyyesininkodu);
                entity.Property(x => x.ArdicilliqCapformaucun);
                entity.Property(x => x.Tesviri);
                entity.Property(x => x.Ustbolme);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Funksionaltesnifatmaddesi_>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Budceproqramininkodlari_>(entity =>
            {
                entity.Property(x => x.Kod);
                entity.Property(x => x.Adi);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Budceproqramininkodlari_>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Tesdiqedensexslerucunrollar_>(entity =>
            {
                entity.Property(x => x.Kod);
                entity.Property(x => x.Capucun);
                entity.Property(x => x.Yonlendirmeyeicazeverilir);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Tesdiqedensexslerucunrollar_>().HasOne(t => t.MesuliyyetRolu).WithMany(m => m.Tesdiqedensexslerucunrollar_s).HasForeignKey(t => t.MesuliyyetRoluId);
            modelBuilder.Entity<Tesdiqedensexslerucunrollar_>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Inzibatitesnifat_>(entity =>
            {
                entity.Property(x => x.Kod);
                entity.Property(x => x.Adi);
                entity.Property(x => x.Tesviri);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Inzibatitesnifat_>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Teserrufatemeliyyatlari_Esas>(entity =>
            {
                entity.Property(x => x.Adi);
                entity.Property(x => x.Tamadi);
                entity.Property(x => x.Teserrufatemeliyyatlari);
                entity.Property(x => x.Istifadeet_Budcelesmede);
                entity.Property(x => x.Istifadeet_Beynelxalqucotda);
                entity.Property(x => x.Istifadeet_Secimucun);
                entity.Property(x => x.Istifadeet_Senedlerreyestrinde);
                entity.Property(x => x.Istifadeet_Girismehdudiyyetleriucun);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Teserrufatemeliyyatlari_Esas>().HasOne(t => t.Mexaric).WithMany(m => m.Teserrufatemeliyyatlari_Esases).HasForeignKey(t => t.MexaricId);
            modelBuilder.Entity<Teserrufatemeliyyatlari_Esas>().HasOne(t => t.Medaxil).WithMany(m => m.Teserrufatemeliyyatlari_Esases).HasForeignKey(t => t.MedaxilId);
            modelBuilder.Entity<Teserrufatemeliyyatlari_Esas>().HasOne(t => t.MelumatMenbeyi).WithMany(m => m.Teserrufatemeliyyatlari_Esases).HasForeignKey(t => t.MelumatMenbeyiId);
            modelBuilder.Entity<Teserrufatemeliyyatlari_Esas>().HasOne(t => t.Tesnifatkodununkateqoriyasi_).WithMany(t => t.Teserrufatemeliyyatlari_Esases).HasForeignKey(t => t.Tesnifatkodununkateqoriyasi_Id);
            modelBuilder.Entity<Teserrufatemeliyyatlari_Esas>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Tesnifatkodununkateqoriyasi_>(entity =>
            {
                entity.Property(x => x.Kod);
                entity.Property(x => x.Adi);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Tesnifatkodununkateqoriyasi_>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Vezifeler_Esas>(entity =>
            {
                entity.Property(x => x.Adi);
                entity.Property(x => x.Qisaadi);
                entity.Property(x => x.Ardicilliq);
                entity.Property(x => x.Vezifestatcedvelinedaxiledilib);
                entity.Property(x => x.Vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir);
                entity.Property(x => x.Tarix);
                entity.Property(x => x.Tarix_);
                entity.Property(x => x.Zereregoreelavehaqq_Zereregoreelavehaqqodenilir);
                entity.Property(x => x.Zereregoreelavehaqq_Emsal);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Vezifeler_Esas>().HasOne(v => v.HerbiUcotKateqoriyasi).WithMany(h => h.Vezifeler_Esases).HasForeignKey(v => v.HerbiUcotKateqoriyasiId);
            modelBuilder.Entity<Vezifeler_Esas>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Bolme_>(entity =>
            {
                entity.Property(x => x.Kod);
                entity.Property(x => x.Bolme);
                entity.Property(x => x.Registerehereketedilmesin);
                entity.Property(x => x.Tesviriad);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Bolme_>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Filiallar_>(entity =>
            {
                entity.Property(x => x.Kod);
                entity.Property(x => x.Ad);
                entity.Property(x => x.Qisaadi);
                entity.Property(x => x.Ardicilliq);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Filiallar_>().HasOne(x => x.Parent).WithMany(x => x.Children).HasForeignKey(x => x.ParentId);
            modelBuilder.Entity<Filiallar_>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Fealiyyetistiqameti_Esas>(entity =>
            {
                entity.Property(x => x.TextBox);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Fealiyyetistiqameti_Esas>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Kassalar_Esas>(entity =>
            {
                entity.Property(x => x.Adi);
                entity.Property(x => x.Valyuta);
                entity.Property(x => x.Identifikasiya);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Kassalar_Esas>().HasOne(k => k.Catalog69c9533c035ef67479d606c9_Esas).WithMany(c => c.Kassalar_Esases).HasForeignKey(k => k.Catalog69c9533c035ef67479d606c9_EsasId);
            modelBuilder.Entity<Kassalar_Esas>().HasOne(k => k.Muessise_Tabelimuessiseler).WithMany(m => m.Kassalar_Esases).HasForeignKey(k => k.Muessise_TabelimuessiselerId);
            modelBuilder.Entity<Kassalar_Esas>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Muessise_Umumimelumat>(entity =>
            {
                entity.Property(x => x.Nomre);
                entity.Property(x => x.Kod);
                entity.Property(x => x.Basmuessise);
                entity.Property(x => x.TextBox);
                entity.Property(x => x.Fizikisexs);
                entity.Property(x => x.VOEN);
                entity.Property(x => x.Prefiks);
                entity.Property(x => x.XIUXOninadi);
                entity.Property(x => x.XNKninadi);
                entity.Property(x => x.Baskreditserencamcisininadi);
                entity.Property(x => x.Baskreditserencamcisinininzibatikodu);
                entity.Property(x => x.Qeydiyyattarixi);
                entity.Property(x => x.XNKninkodu);
                entity.Property(x => x.Adlari_Adi);
                entity.Property(x => x.Adlari_Qisaadi);
                entity.Property(x => x.Adlari_Tamadi);
                entity.Property(x => x.Adlari_Isadi);
                entity.Property(x => x.Adlari_Ardicilliq);
                entity.Property(x => x.Adlari_Serh);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Muessise_Umumimelumat>().HasOne(m => m.Nov).WithMany(n => n.Muessise_Umumimelumats).HasForeignKey(m => m.NovId);
            modelBuilder.Entity<Muessise_Umumimelumat>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Muessise_Tabelimuessiseler>(entity =>
            {
                entity.Property(x => x.Tabelimuessiselerinadi).IsRequired();
                entity.Property(x => x.VOEN).IsRequired();
                entity.Property(x => x.Kodu).IsRequired();
                entity.Property(x => x.Ardicilliq).IsRequired();
                entity.Property(x => x.Serh).IsRequired();
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Muessise_Tabelimuessiseler>().HasOne(m => m.Muessise_Umumimelumat).WithMany(m => m.Muessise_Tabelimuessiselers).HasForeignKey(m => m.Muessise_UmumimelumatId);
            modelBuilder.Entity<Muessise_Tabelimuessiseler>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Catalog69c9533c035ef67479d606c9_Esas>(entity =>
            {
                entity.Property(x => x.TextBox);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Catalog69c9533c035ef67479d606c9_Esas>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Catalog69c965fb035ef67479d606ca_Esas>(entity =>
            {
                entity.Property(x => x.Adi);
                entity.Property(x => x.Kod);
                entity.Property(x => x.MuessisesertigelirevahidvergiSGVVodeyicisidir);
                entity.Property(x => x.GelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur);
                entity.Property(x => x.Muhasibatucotundadovrilik);
                entity.Property(x => x.Vergiucotundadovrilik);
                entity.Property(x => x.Muhasibatucotundahesablamausulu);
                entity.Property(x => x.Herayyenidenhesabla);
                entity.Property(x => x.Vergiucotundanormativusul);
                entity.Property(x => x.EOFdanillikayirmafaizleri);
                entity.Property(x => x.Ilerzindeayirmalarinensonmebleg);
                entity.Property(x => x.Muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri);
                entity.Property(x => x.Hesab538vastesileborcunqarsiliqlizacotu);
                entity.Property(x => x.NumberBox);
                entity.Property(x => x.NumberBox1);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Catalog69c965fb035ef67479d606ca_Esas>().HasOne(c => c.MuhasibatUcotundaHesablamaUsulu).WithMany(m => m.Catalog69c965fb035ef67479d606ca_Esases).HasForeignKey(c => c.MuhasibatUcotundaHesablamaUsuluId);
            modelBuilder.Entity<Catalog69c965fb035ef67479d606ca_Esas>().HasOne(c => c.FerqlerNovu).WithMany(f => f.Catalog69c965fb035ef67479d606ca_Esases).HasForeignKey(c => c.FerqlerNovuId);
            modelBuilder.Entity<Catalog69c965fb035ef67479d606ca_Esas>().HasOne(c => c.VegiUcotundaDovrilik).WithMany(v => v.Catalog69c965fb035ef67479d606ca_Esases).HasForeignKey(c => c.VegiUcotundaDovrilikId);
            modelBuilder.Entity<Catalog69c965fb035ef67479d606ca_Esas>().HasOne(c => c.Dovrilik).WithMany(d => d.Catalog69c965fb035ef67479d606ca_Esases).HasForeignKey(c => c.DovrilikId);
            modelBuilder.Entity<Catalog69c965fb035ef67479d606ca_Esas>().HasOne(c => c.FealiyyetNovu).WithMany(f => f.Catalog69c965fb035ef67479d606ca_Esases).HasForeignKey(c => c.FealiyyetNovuId);
            modelBuilder.Entity<Catalog69c965fb035ef67479d606ca_Esas>().HasOne(c => c.TeskilatiHuquqiFormalar).WithMany(t => t.Catalog69c965fb035ef67479d606ca_Esases).HasForeignKey(c => c.TeskilatiHuquqiFormalarId);
            modelBuilder.Entity<Catalog69c965fb035ef67479d606ca_Esas>().HasOne(c => c.FealiyyetNovu).WithMany(f => f.Catalog69c965fb035ef67479d606ca_Esases).HasForeignKey(c => c.FealiyyetNovuId);
            modelBuilder.Entity<Catalog69c965fb035ef67479d606ca_Esas>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Senedlerintesdiqlenmesimarsrutu_ModalForm>(entity =>
            {
                entity.Property(x => x.Kod);
                entity.Property(x => x.Adi);
                entity.Property(x => x.Ustbolme);
                entity.Property(x => x.Senedinnovu);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Senedlerintesdiqlenmesimarsrutu_ModalForm>().HasOne(s => s.Muessise_Tabelimuessiseler).WithMany(m => m.Senedlerintesdiqlenmesimarsrutu_ModalForms).HasForeignKey(s => s.Muessise_TabelimuessiselerId);
            modelBuilder.Entity<Senedlerintesdiqlenmesimarsrutu_ModalForm>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Valyutalar_Esas>(entity =>
            {
                entity.Property(x => x.Valyutaninadi);
                entity.Property(x => x.Reqemsalkod);
                entity.Property(x => x.Simvolkodu);
                entity.Property(x => x.Eliledaxiledilir);
                entity.Property(x => x.Internetdenyuklenir);
                entity.Property(x => x.Basqavalyutaninmezennesiilebaglidir);
                entity.Property(x => x.Dusturuzrehesablanir);
                entity.Property(x => x.Elaveedilmismebleg);
                entity.Property(x => x.Bir);
                entity.Property(x => x.Bes);
                entity.Property(x => x.Iki);
                entity.Property(x => x.Bir_);
                entity.Property(x => x.Iki_);
                entity.Property(x => x.Bes_);
                entity.Property(x => x.TextBox);
                entity.Property(x => x.TextBox1);
                entity.Property(x => x.Mebleginsozleyazilmamisali_Mebleg);
                entity.Property(x => x.Mebleginsozleyazilmamisali_Mebleginyazilisi);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Valyutalar_Esas>().HasOne(v => v.KesrDereceSayi).WithMany(k => k.Valyutalar_Esases).HasForeignKey(v => v.KesrDereceSayiId);
            modelBuilder.Entity<Valyutalar_Esas>().HasOne(v => v.Cins).WithMany(c => c.Valyutalar_Esases).HasForeignKey(v => v.CinsId);
            modelBuilder.Entity<Valyutalar_Esas>().HasOne(v => v.Cins).WithMany(c => c.Valyutalar_Esases).HasForeignKey(v => v.CinsId);
            modelBuilder.Entity<Valyutalar_Esas>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Valyutamezenneleri>(entity =>
            {
                entity.Property(x => x.Mezennenintarixi);
                entity.Property(x => x.Valyuta).IsRequired();
                entity.Property(x => x.Mezenne);
                entity.Property(x => x.Tambolunme).IsRequired();
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Valyutamezenneleri>().HasOne(v => v.Valyutalar_Esas).WithMany(v => v.Valyutamezenneleris).HasForeignKey(v => v.Valyutalar_EsasId);
            modelBuilder.Entity<Valyutamezenneleri>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Bankhesablari_Esas>(entity =>
            {
                entity.Property(x => x.Adi);
                entity.Property(x => x.Hesabinnomresi);
                entity.Property(x => x.Xezinehesabkodu);
                entity.Property(x => x.IsOlkeDaxilinde);
                entity.Property(x => x.Esashesab);
                entity.Property(x => x.Muxbirlesmedenezerealma);
                entity.Property(x => x.Odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever);
                entity.Property(x => x.Hesabbaglidir);
                entity.Property(x => x.Odenisinicramuddetigun);
                entity.Property(x => x.Esas_Bankrekvizitlerinideyis);
                entity.Property(x => x.Esas_BEK);
                entity.Property(x => x.Esas_SWIFTBIC);
                entity.Property(x => x.Esas_Adi);
                entity.Property(x => x.Esas_Muxbirhesab);
                entity.Property(x => x.Esas_Seher);
                entity.Property(x => x.Null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir);
                entity.Property(x => x.Null_Bankrekvizitlerinideyis);
                entity.Property(x => x.Null_BEK);
                entity.Property(x => x.Null_SWIFTBIC);
                entity.Property(x => x.Null_Muxbirhesab);
                entity.Property(x => x.Null_Adi);
                entity.Property(x => x.Null_Seher);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Bankhesablari_Esas>().HasOne(b => b.Valyutamezenneleri).WithMany(v => v.Bankhesablari_Esases).HasForeignKey(b => b.ValyutamezenneleriId);
            modelBuilder.Entity<Bankhesablari_Esas>().HasOne(b => b.HesabinNovu).WithMany(h => h.Bankhesablari_Esases).HasForeignKey(b => b.HesabinNovuId);
            modelBuilder.Entity<Bankhesablari_Esas>().HasOne(b => b.Muessise_Tabelimuessiseler).WithMany(m => m.Bankhesablari_Esases).HasForeignKey(b => b.Muessise_TabelimuessiselerId);
            modelBuilder.Entity<Bankhesablari_Esas>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<ImzahuququolanSexsler_Esas>(entity =>
            {
                entity.Property(x => x.Nomre);
                entity.Property(x => x.Kod);
                entity.Property(x => x.Mesulsexs);
                entity.Property(x => x.MuessiseShexs);
                entity.Property(x => x.Capucunvezifetesviri);
                entity.Property(x => x.Isadi);
                entity.Property(x => x.Statcedveliuzrevezife);
                entity.Property(x => x.Etibarliliqdovru_Baslama);
                entity.Property(x => x.Etibarliliqdovru_Bitme);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<ImzahuququolanSexsler_Esas>().HasOne(i => i.Vezifeler_Esas).WithMany(v => v.ImzahuququolanSexsler_Esases).HasForeignKey(i => i.Vezifeler_EsasId);
            modelBuilder.Entity<ImzahuququolanSexsler_Esas>().HasOne(i => i.Muessise_Tabelimuessiseler).WithMany(m => m.ImzahuququolanSexsler_Esases).HasForeignKey(i => i.Muessise_TabelimuessiselerId);
            modelBuilder.Entity<ImzahuququolanSexsler_Esas>().HasQueryFilter(p => !p.IsDeleted);
            modelBuilder.Entity<Kontragentler_Umumimelumat>(entity =>
            {
                entity.Property(x => x.Kodu);
                entity.Property(x => x.Qeydiyyattarixi);
                entity.Property(x => x.Qishuqadi);
                entity.Property(x => x.Tevelludu);
                entity.Property(x => x.Esasmenecer);
                entity.Property(x => x.Seher);
                entity.Property(x => x.VOEN);
                entity.Property(x => x.ASK);
                entity.Property(x => x.MTUTuzrekod);
                entity.Property(x => x.Techizatci);
                entity.Property(x => x.Musteri);
                entity.Property(x => x.Sairmunasibetler);
                entity.Property(x => x.Rabiteprovayderi);
                entity.Property(x => x.EDVteqdimedir);
                entity.Property(p => p.IsDeleted);
            });
            modelBuilder.Entity<Kontragentler_Umumimelumat>().HasOne(k => k.Cins).WithMany(c => c.Kontragentler_Umumimelumats).HasForeignKey(k => k.CinsId);
            modelBuilder.Entity<Kontragentler_Umumimelumat>().HasOne(k => k.KontragentinNovu).WithMany(k => k.Kontragentler_Umumimelumats).HasForeignKey(k => k.KontragentinNovuId);
            modelBuilder.Entity<Kontragentler_Umumimelumat>().HasQueryFilter(p => !p.IsDeleted);
        }

        public DbSet<MelumatMenbeyi> MelumatMenbeyis => Set<MelumatMenbeyi>();
        public DbSet<Medaxil> Medaxils => Set<Medaxil>();
        public DbSet<Mexaric> Mexarics => Set<Mexaric>();
        public DbSet<HerbiUcotKateqoriyasi> HerbiUcotKateqoriyasis => Set<HerbiUcotKateqoriyasi>();
        public DbSet<FealiyyetNovu> FealiyyetNovus => Set<FealiyyetNovu>();
        public DbSet<TeskilatiHuquqiFormalar> TeskilatiHuquqiFormalars => Set<TeskilatiHuquqiFormalar>();
        public DbSet<BolusdurmeBazasi> BolusdurmeBazasis => Set<BolusdurmeBazasi>();
        public DbSet<Dovrilik> Dovriliks => Set<Dovrilik>();
        public DbSet<VegiUcotundaDovrilik> VegiUcotundaDovriliks => Set<VegiUcotundaDovrilik>();
        public DbSet<MuhasibatUcotundaHesablamaUsulu> MuhasibatUcotundaHesablamaUsulus => Set<MuhasibatUcotundaHesablamaUsulu>();
        public DbSet<FerqlerNovu> FerqlerNovus => Set<FerqlerNovu>();
        public DbSet<Cins> Cinses => Set<Cins>();
        public DbSet<KesrDereceSayi> KesrDereceSayis => Set<KesrDereceSayi>();
        public DbSet<HesabinNovu> HesabinNovus => Set<HesabinNovu>();
        public DbSet<Nov> Novs => Set<Nov>();
        public DbSet<KontragentinNovu> KontragentinNovus => Set<KontragentinNovu>();
        public DbSet<Fond_> Fond_s => Set<Fond_>();
        public DbSet<Funksionaltesnifatmaddesi_> Funksionaltesnifatmaddesi_s => Set<Funksionaltesnifatmaddesi_>();
        public DbSet<Budceproqramininkodlari_> Budceproqramininkodlari_s => Set<Budceproqramininkodlari_>();
        public DbSet<Tesdiqedensexslerucunrollar_> Tesdiqedensexslerucunrollar_s => Set<Tesdiqedensexslerucunrollar_>();
        public DbSet<Inzibatitesnifat_> Inzibatitesnifat_s => Set<Inzibatitesnifat_>();
        public DbSet<Teserrufatemeliyyatlari_Esas> Teserrufatemeliyyatlari_Esases => Set<Teserrufatemeliyyatlari_Esas>();
        public DbSet<Tesnifatkodununkateqoriyasi_> Tesnifatkodununkateqoriyasi_s => Set<Tesnifatkodununkateqoriyasi_>();
        public DbSet<Vezifeler_Esas> Vezifeler_Esases => Set<Vezifeler_Esas>();
        public DbSet<Bolme_> Bolme_s => Set<Bolme_>();
        public DbSet<Filiallar_> Filiallar_s => Set<Filiallar_>();
        public DbSet<Fealiyyetistiqameti_Esas> Fealiyyetistiqameti_Esases => Set<Fealiyyetistiqameti_Esas>();
        public DbSet<Kassalar_Esas> Kassalar_Esases => Set<Kassalar_Esas>();
        public DbSet<Muessise_Umumimelumat> Muessise_Umumimelumats => Set<Muessise_Umumimelumat>();
        public DbSet<Muessise_Tabelimuessiseler> Muessise_Tabelimuessiselers => Set<Muessise_Tabelimuessiseler>();
        public DbSet<Catalog69c9533c035ef67479d606c9_Esas> Catalog69c9533c035ef67479d606c9_Esases => Set<Catalog69c9533c035ef67479d606c9_Esas>();
        public DbSet<Catalog69c965fb035ef67479d606ca_Esas> Catalog69c965fb035ef67479d606ca_Esases => Set<Catalog69c965fb035ef67479d606ca_Esas>();
        public DbSet<Senedlerintesdiqlenmesimarsrutu_ModalForm> Senedlerintesdiqlenmesimarsrutu_ModalForms => Set<Senedlerintesdiqlenmesimarsrutu_ModalForm>();
        public DbSet<Valyutalar_Esas> Valyutalar_Esases => Set<Valyutalar_Esas>();
        public DbSet<Valyutamezenneleri> Valyutamezenneleris => Set<Valyutamezenneleri>();
        public DbSet<Bankhesablari_Esas> Bankhesablari_Esases => Set<Bankhesablari_Esas>();
        public DbSet<ImzahuququolanSexsler_Esas> ImzahuququolanSexsler_Esases => Set<ImzahuququolanSexsler_Esas>();
        public DbSet<Kontragentler_Umumimelumat> Kontragentler_Umumimelumats => Set<Kontragentler_Umumimelumat>();
    
    public DbSet<Trigger> Triggers => Set<Trigger>();
    public DbSet<TriggerPipeline> TriggerPipelines => Set<TriggerPipeline>();
}
}