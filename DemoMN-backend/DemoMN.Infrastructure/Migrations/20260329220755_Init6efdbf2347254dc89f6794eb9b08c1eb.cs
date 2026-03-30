using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace DemoMN.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class Init6efdbf2347254dc89f6794eb9b08c1eb : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Bolme_s",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Kod = table.Column<string>(type: "text", nullable: true),
                    Bolme = table.Column<string>(type: "text", nullable: true),
                    Registerehereketedilmesin = table.Column<bool>(type: "boolean", nullable: true),
                    Tesviriad = table.Column<string>(type: "text", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Bolme_s", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "BolusdurmeBazasis",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_BolusdurmeBazasis", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Budceproqramininkodlari_s",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Kod = table.Column<string>(type: "text", nullable: true),
                    Adi = table.Column<string>(type: "text", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Budceproqramininkodlari_s", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Catalog69c9533c035ef67479d606c9_Esases",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    TextBox = table.Column<string>(type: "text", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Catalog69c9533c035ef67479d606c9_Esases", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Cinses",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Cinses", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Dovriliks",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Dovriliks", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Fealiyyetistiqameti_Esases",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    TextBox = table.Column<string>(type: "text", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Fealiyyetistiqameti_Esases", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "FealiyyetNovus",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FealiyyetNovus", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "FerqlerNovus",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FerqlerNovus", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Filiallar_s",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Kod = table.Column<string>(type: "text", nullable: true),
                    Ad = table.Column<string>(type: "text", nullable: true),
                    Qisaadi = table.Column<string>(type: "text", nullable: true),
                    Ardicilliq = table.Column<decimal>(type: "numeric", nullable: true),
                    ParentId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Filiallar_s", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Filiallar_s_Filiallar_s_ParentId",
                        column: x => x.ParentId,
                        principalTable: "Filiallar_s",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Fond_s",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Kod = table.Column<string>(type: "text", nullable: true),
                    Adi = table.Column<string>(type: "text", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Fond_s", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Funksionaltesnifatmaddesi_s",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Madde = table.Column<string>(type: "text", nullable: true),
                    Budceseviyyesininkodu = table.Column<string>(type: "text", nullable: true),
                    ArdicilliqCapformaucun = table.Column<decimal>(type: "numeric", nullable: true),
                    Tesviri = table.Column<string>(type: "text", nullable: true),
                    Ustbolme = table.Column<string>(type: "text", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Funksionaltesnifatmaddesi_s", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "HerbiUcotKateqoriyasis",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HerbiUcotKateqoriyasis", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "HesabinNovus",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_HesabinNovus", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Inzibatitesnifat_s",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Kod = table.Column<string>(type: "text", nullable: true),
                    Adi = table.Column<string>(type: "text", nullable: true),
                    Tesviri = table.Column<string>(type: "text", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Inzibatitesnifat_s", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "KesrDereceSayis",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KesrDereceSayis", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "KontragentinNovus",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_KontragentinNovus", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Medaxils",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Medaxils", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "MelumatMenbeyis",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MelumatMenbeyis", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "MesuliyyetRolus",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MesuliyyetRolus", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Mexarics",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Mexarics", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "MuhasibatUcotundaHesablamaUsulus",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MuhasibatUcotundaHesablamaUsulus", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Novs",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Novs", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "TeskilatiHuquqiFormalars",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TeskilatiHuquqiFormalars", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Tesnifatkodununkateqoriyasi_s",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Kod = table.Column<string>(type: "text", nullable: true),
                    Adi = table.Column<string>(type: "text", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tesnifatkodununkateqoriyasi_s", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "TriggerPipelines",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Name = table.Column<string>(type: "text", nullable: false),
                    EntityName = table.Column<string>(type: "text", nullable: false),
                    EventType = table.Column<string>(type: "text", nullable: false),
                    StepsJson = table.Column<string>(type: "text", nullable: false),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TriggerPipelines", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Triggers",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Name = table.Column<string>(type: "text", nullable: false),
                    EntityName = table.Column<string>(type: "text", nullable: false),
                    EventType = table.Column<string>(type: "text", nullable: false),
                    ActionQuery = table.Column<string>(type: "text", nullable: false),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false),
                    ExecutionOrder = table.Column<int>(type: "integer", nullable: false),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Triggers", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "VegiUcotundaDovriliks",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Value = table.Column<string>(type: "text", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_VegiUcotundaDovriliks", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Vezifeler_Esases",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Adi = table.Column<string>(type: "text", nullable: true),
                    Qisaadi = table.Column<string>(type: "text", nullable: true),
                    Ardicilliq = table.Column<decimal>(type: "numeric", nullable: true),
                    Vezifestatcedvelinedaxiledilib = table.Column<bool>(type: "boolean", nullable: true),
                    Vezifestatcedvelindencixarilibvebutarixdenistifadeedilmir = table.Column<bool>(type: "boolean", nullable: true),
                    Tarix = table.Column<DateOnly>(type: "date", nullable: true),
                    Tarix_ = table.Column<DateOnly>(type: "date", nullable: true),
                    Zereregoreelavehaqq_Zereregoreelavehaqqodenilir = table.Column<bool>(type: "boolean", nullable: true),
                    Zereregoreelavehaqq_Emsal = table.Column<decimal>(type: "numeric", nullable: true),
                    HerbiUcotKateqoriyasiId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Vezifeler_Esases", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Vezifeler_Esases_HerbiUcotKateqoriyasis_HerbiUcotKateqoriya~",
                        column: x => x.HerbiUcotKateqoriyasiId,
                        principalTable: "HerbiUcotKateqoriyasis",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Valyutalar_Esases",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Valyutaninadi = table.Column<string>(type: "text", nullable: true),
                    Reqemsalkod = table.Column<string>(type: "text", nullable: true),
                    Simvolkodu = table.Column<string>(type: "text", nullable: true),
                    Eliledaxiledilir = table.Column<bool>(type: "boolean", nullable: true),
                    Internetdenyuklenir = table.Column<bool>(type: "boolean", nullable: true),
                    Basqavalyutaninmezennesiilebaglidir = table.Column<bool>(type: "boolean", nullable: true),
                    Dusturuzrehesablanir = table.Column<bool>(type: "boolean", nullable: true),
                    Elaveedilmismebleg = table.Column<decimal>(type: "numeric", nullable: true),
                    Bir = table.Column<string>(type: "text", nullable: true),
                    Bes = table.Column<string>(type: "text", nullable: true),
                    Iki = table.Column<string>(type: "text", nullable: true),
                    Bir_ = table.Column<string>(type: "text", nullable: true),
                    Iki_ = table.Column<string>(type: "text", nullable: true),
                    Bes_ = table.Column<string>(type: "text", nullable: true),
                    TextBox = table.Column<string>(type: "text", nullable: true),
                    TextBox1 = table.Column<string>(type: "text", nullable: true),
                    Mebleginsozleyazilmamisali_Mebleg = table.Column<decimal>(type: "numeric", nullable: true),
                    Mebleginsozleyazilmamisali_Mebleginyazilisi = table.Column<string>(type: "text", nullable: true),
                    CinsId = table.Column<Guid>(type: "uuid", nullable: true),
                    KesrDereceSayiId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Valyutalar_Esases", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Valyutalar_Esases_Cinses_CinsId",
                        column: x => x.CinsId,
                        principalTable: "Cinses",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Valyutalar_Esases_KesrDereceSayis_KesrDereceSayiId",
                        column: x => x.KesrDereceSayiId,
                        principalTable: "KesrDereceSayis",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Kontragentler_Umumimelumats",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Kodu = table.Column<string>(type: "text", nullable: true),
                    Qeydiyyattarixi = table.Column<DateOnly>(type: "date", nullable: true),
                    Qishuqadi = table.Column<string>(type: "text", nullable: true),
                    Tevelludu = table.Column<DateOnly>(type: "date", nullable: true),
                    Esasmenecer = table.Column<string>(type: "text", nullable: true),
                    Seher = table.Column<string>(type: "text", nullable: true),
                    VOEN = table.Column<string>(type: "text", nullable: true),
                    ASK = table.Column<string>(type: "text", nullable: true),
                    MTUTuzrekod = table.Column<string>(type: "text", nullable: true),
                    Techizatci = table.Column<bool>(type: "boolean", nullable: true),
                    Musteri = table.Column<bool>(type: "boolean", nullable: true),
                    Sairmunasibetler = table.Column<bool>(type: "boolean", nullable: true),
                    Rabiteprovayderi = table.Column<bool>(type: "boolean", nullable: true),
                    EDVteqdimedir = table.Column<bool>(type: "boolean", nullable: true),
                    KontragentinNovuId = table.Column<Guid>(type: "uuid", nullable: true),
                    CinsId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Kontragentler_Umumimelumats", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Kontragentler_Umumimelumats_Cinses_CinsId",
                        column: x => x.CinsId,
                        principalTable: "Cinses",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Kontragentler_Umumimelumats_KontragentinNovus_KontragentinN~",
                        column: x => x.KontragentinNovuId,
                        principalTable: "KontragentinNovus",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Tesdiqedensexslerucunrollar_s",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Kod = table.Column<string>(type: "text", nullable: true),
                    Capucun = table.Column<string>(type: "text", nullable: true),
                    Yonlendirmeyeicazeverilir = table.Column<bool>(type: "boolean", nullable: true),
                    MesuliyyetRoluId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Tesdiqedensexslerucunrollar_s", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Tesdiqedensexslerucunrollar_s_MesuliyyetRolus_MesuliyyetRol~",
                        column: x => x.MesuliyyetRoluId,
                        principalTable: "MesuliyyetRolus",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Muessise_Umumimelumats",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Nomre = table.Column<string>(type: "text", nullable: true),
                    Kod = table.Column<string>(type: "text", nullable: true),
                    Basmuessise = table.Column<string>(type: "text", nullable: true),
                    TextBox = table.Column<string>(type: "text", nullable: true),
                    Fizikisexs = table.Column<string>(type: "text", nullable: true),
                    VOEN = table.Column<string>(type: "text", nullable: true),
                    Prefiks = table.Column<string>(type: "text", nullable: true),
                    XIUXOninadi = table.Column<string>(type: "text", nullable: true),
                    XNKninadi = table.Column<string>(type: "text", nullable: true),
                    Baskreditserencamcisininadi = table.Column<string>(type: "text", nullable: true),
                    Baskreditserencamcisinininzibatikodu = table.Column<string>(type: "text", nullable: true),
                    Qeydiyyattarixi = table.Column<string>(type: "text", nullable: true),
                    XNKninkodu = table.Column<string>(type: "text", nullable: true),
                    Adlari_Adi = table.Column<string>(type: "text", nullable: true),
                    Adlari_Qisaadi = table.Column<string>(type: "text", nullable: true),
                    Adlari_Tamadi = table.Column<string>(type: "text", nullable: true),
                    Adlari_Isadi = table.Column<string>(type: "text", nullable: true),
                    Adlari_Ardicilliq = table.Column<decimal>(type: "numeric", nullable: true),
                    Adlari_Serh = table.Column<string>(type: "text", nullable: true),
                    NovId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Muessise_Umumimelumats", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Muessise_Umumimelumats_Novs_NovId",
                        column: x => x.NovId,
                        principalTable: "Novs",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Teserrufatemeliyyatlari_Esases",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Adi = table.Column<string>(type: "text", nullable: true),
                    Tamadi = table.Column<string>(type: "text", nullable: true),
                    Teserrufatemeliyyatlari = table.Column<string>(type: "text", nullable: true),
                    Istifadeet_Budcelesmede = table.Column<bool>(type: "boolean", nullable: true),
                    Istifadeet_Beynelxalqucotda = table.Column<bool>(type: "boolean", nullable: true),
                    Istifadeet_Secimucun = table.Column<bool>(type: "boolean", nullable: true),
                    Istifadeet_Senedlerreyestrinde = table.Column<bool>(type: "boolean", nullable: true),
                    Istifadeet_Girismehdudiyyetleriucun = table.Column<bool>(type: "boolean", nullable: true),
                    Tesnifatkodununkateqoriyasi_Id = table.Column<Guid>(type: "uuid", nullable: true),
                    MelumatMenbeyiId = table.Column<Guid>(type: "uuid", nullable: true),
                    MedaxilId = table.Column<Guid>(type: "uuid", nullable: true),
                    MexaricId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Teserrufatemeliyyatlari_Esases", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Teserrufatemeliyyatlari_Esases_Medaxils_MedaxilId",
                        column: x => x.MedaxilId,
                        principalTable: "Medaxils",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Teserrufatemeliyyatlari_Esases_MelumatMenbeyis_MelumatMenbe~",
                        column: x => x.MelumatMenbeyiId,
                        principalTable: "MelumatMenbeyis",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Teserrufatemeliyyatlari_Esases_Mexarics_MexaricId",
                        column: x => x.MexaricId,
                        principalTable: "Mexarics",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Teserrufatemeliyyatlari_Esases_Tesnifatkodununkateqoriyasi_~",
                        column: x => x.Tesnifatkodununkateqoriyasi_Id,
                        principalTable: "Tesnifatkodununkateqoriyasi_s",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Catalog69c965fb035ef67479d606ca_Esases",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Adi = table.Column<string>(type: "text", nullable: true),
                    Kod = table.Column<string>(type: "text", nullable: true),
                    MuessisesertigelirevahidvergiSGVVodeyicisidir = table.Column<bool>(type: "boolean", nullable: true),
                    GelirvergisiuzrehesablamarinucotMUE1802tetbiqolunur = table.Column<bool>(type: "boolean", nullable: true),
                    Muhasibatucotundadovrilik = table.Column<bool>(type: "boolean", nullable: true),
                    Vergiucotundadovrilik = table.Column<bool>(type: "boolean", nullable: true),
                    Muhasibatucotundahesablamausulu = table.Column<bool>(type: "boolean", nullable: true),
                    Herayyenidenhesabla = table.Column<bool>(type: "boolean", nullable: true),
                    Vergiucotundanormativusul = table.Column<bool>(type: "boolean", nullable: true),
                    EOFdanillikayirmafaizleri = table.Column<bool>(type: "boolean", nullable: true),
                    Ilerzindeayirmalarinensonmebleg = table.Column<bool>(type: "boolean", nullable: true),
                    Muessiseninemekdaslariuzredetallasdirlmaileemeyinodenisxercleri = table.Column<bool>(type: "boolean", nullable: true),
                    Hesab538vastesileborcunqarsiliqlizacotu = table.Column<bool>(type: "boolean", nullable: true),
                    NumberBox = table.Column<decimal>(type: "numeric", nullable: true),
                    NumberBox1 = table.Column<decimal>(type: "numeric", nullable: true),
                    FealiyyetNovuId = table.Column<Guid>(type: "uuid", nullable: true),
                    TeskilatiHuquqiFormalarId = table.Column<Guid>(type: "uuid", nullable: true),
                    DovrilikId = table.Column<Guid>(type: "uuid", nullable: true),
                    VegiUcotundaDovrilikId = table.Column<Guid>(type: "uuid", nullable: true),
                    FerqlerNovuId = table.Column<Guid>(type: "uuid", nullable: true),
                    MuhasibatUcotundaHesablamaUsuluId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Catalog69c965fb035ef67479d606ca_Esases", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Catalog69c965fb035ef67479d606ca_Esases_Dovriliks_DovrilikId",
                        column: x => x.DovrilikId,
                        principalTable: "Dovriliks",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Catalog69c965fb035ef67479d606ca_Esases_FealiyyetNovus_Feali~",
                        column: x => x.FealiyyetNovuId,
                        principalTable: "FealiyyetNovus",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Catalog69c965fb035ef67479d606ca_Esases_FerqlerNovus_Ferqler~",
                        column: x => x.FerqlerNovuId,
                        principalTable: "FerqlerNovus",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Catalog69c965fb035ef67479d606ca_Esases_MuhasibatUcotundaHes~",
                        column: x => x.MuhasibatUcotundaHesablamaUsuluId,
                        principalTable: "MuhasibatUcotundaHesablamaUsulus",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Catalog69c965fb035ef67479d606ca_Esases_TeskilatiHuquqiForma~",
                        column: x => x.TeskilatiHuquqiFormalarId,
                        principalTable: "TeskilatiHuquqiFormalars",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Catalog69c965fb035ef67479d606ca_Esases_VegiUcotundaDovrilik~",
                        column: x => x.VegiUcotundaDovrilikId,
                        principalTable: "VegiUcotundaDovriliks",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Valyutamezenneleris",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Mezennenintarixi = table.Column<DateOnly>(type: "date", nullable: false),
                    Valyuta = table.Column<string>(type: "text", nullable: false),
                    Mezenne = table.Column<decimal>(type: "numeric", nullable: false),
                    Tambolunme = table.Column<string>(type: "text", nullable: false),
                    Valyutalar_EsasId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Valyutamezenneleris", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Valyutamezenneleris_Valyutalar_Esases_Valyutalar_EsasId",
                        column: x => x.Valyutalar_EsasId,
                        principalTable: "Valyutalar_Esases",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Muessise_Tabelimuessiselers",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Tabelimuessiselerinadi = table.Column<string>(type: "text", nullable: false),
                    VOEN = table.Column<string>(type: "text", nullable: false),
                    Kodu = table.Column<string>(type: "text", nullable: false),
                    Ardicilliq = table.Column<string>(type: "text", nullable: false),
                    Serh = table.Column<string>(type: "text", nullable: false),
                    Muessise_UmumimelumatId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Muessise_Tabelimuessiselers", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Muessise_Tabelimuessiselers_Muessise_Umumimelumats_Muessise~",
                        column: x => x.Muessise_UmumimelumatId,
                        principalTable: "Muessise_Umumimelumats",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Bankhesablari_Esases",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Adi = table.Column<string>(type: "text", nullable: true),
                    Hesabinnomresi = table.Column<string>(type: "text", nullable: true),
                    Xezinehesabkodu = table.Column<string>(type: "text", nullable: true),
                    IsOlkeDaxilinde = table.Column<int>(type: "integer", nullable: true),
                    Esashesab = table.Column<bool>(type: "boolean", nullable: true),
                    Muxbirlesmedenezerealma = table.Column<bool>(type: "boolean", nullable: true),
                    Odemeuzreerizelerolmadanpulvesaitlerininsilinmesineicazever = table.Column<bool>(type: "boolean", nullable: true),
                    Hesabbaglidir = table.Column<bool>(type: "boolean", nullable: true),
                    Odenisinicramuddetigun = table.Column<decimal>(type: "numeric", nullable: true),
                    Esas_Bankrekvizitlerinideyis = table.Column<bool>(type: "boolean", nullable: true),
                    Esas_BEK = table.Column<string>(type: "text", nullable: true),
                    Esas_SWIFTBIC = table.Column<string>(type: "text", nullable: true),
                    Esas_Adi = table.Column<string>(type: "text", nullable: true),
                    Esas_Muxbirhesab = table.Column<string>(type: "text", nullable: true),
                    Esas_Seher = table.Column<string>(type: "text", nullable: true),
                    Null_Odemelerdigerbankdaacilmismuxbirhesablarvasitesileaparilir = table.Column<bool>(type: "boolean", nullable: true),
                    Null_Bankrekvizitlerinideyis = table.Column<bool>(type: "boolean", nullable: true),
                    Null_BEK = table.Column<string>(type: "text", nullable: true),
                    Null_SWIFTBIC = table.Column<string>(type: "text", nullable: true),
                    Null_Muxbirhesab = table.Column<string>(type: "text", nullable: true),
                    Null_Adi = table.Column<string>(type: "text", nullable: true),
                    Null_Seher = table.Column<string>(type: "text", nullable: true),
                    Muessise_TabelimuessiselerId = table.Column<Guid>(type: "uuid", nullable: true),
                    HesabinNovuId = table.Column<Guid>(type: "uuid", nullable: true),
                    ValyutamezenneleriId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Bankhesablari_Esases", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Bankhesablari_Esases_HesabinNovus_HesabinNovuId",
                        column: x => x.HesabinNovuId,
                        principalTable: "HesabinNovus",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Bankhesablari_Esases_Muessise_Tabelimuessiselers_Muessise_T~",
                        column: x => x.Muessise_TabelimuessiselerId,
                        principalTable: "Muessise_Tabelimuessiselers",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Bankhesablari_Esases_Valyutamezenneleris_Valyutamezenneleri~",
                        column: x => x.ValyutamezenneleriId,
                        principalTable: "Valyutamezenneleris",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "ImzahuququolanSexsler_Esases",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Nomre = table.Column<string>(type: "text", nullable: true),
                    Kod = table.Column<string>(type: "text", nullable: true),
                    Mesulsexs = table.Column<string>(type: "text", nullable: true),
                    MuessiseShexs = table.Column<int>(type: "integer", nullable: true),
                    Capucunvezifetesviri = table.Column<string>(type: "text", nullable: true),
                    Isadi = table.Column<string>(type: "text", nullable: true),
                    Statcedveliuzrevezife = table.Column<string>(type: "text", nullable: true),
                    Etibarliliqdovru_Baslama = table.Column<DateOnly>(type: "date", nullable: true),
                    Etibarliliqdovru_Bitme = table.Column<DateOnly>(type: "date", nullable: true),
                    Muessise_TabelimuessiselerId = table.Column<Guid>(type: "uuid", nullable: true),
                    Vezifeler_EsasId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ImzahuququolanSexsler_Esases", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ImzahuququolanSexsler_Esases_Muessise_Tabelimuessiselers_Mu~",
                        column: x => x.Muessise_TabelimuessiselerId,
                        principalTable: "Muessise_Tabelimuessiselers",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_ImzahuququolanSexsler_Esases_Vezifeler_Esases_Vezifeler_Esa~",
                        column: x => x.Vezifeler_EsasId,
                        principalTable: "Vezifeler_Esases",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Kassalar_Esases",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Adi = table.Column<string>(type: "text", nullable: true),
                    Valyuta = table.Column<string>(type: "text", nullable: true),
                    Identifikasiya = table.Column<string>(type: "text", nullable: true),
                    Muessise_TabelimuessiselerId = table.Column<Guid>(type: "uuid", nullable: true),
                    Catalog69c9533c035ef67479d606c9_EsasId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Kassalar_Esases", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Kassalar_Esases_Catalog69c9533c035ef67479d606c9_Esases_Cata~",
                        column: x => x.Catalog69c9533c035ef67479d606c9_EsasId,
                        principalTable: "Catalog69c9533c035ef67479d606c9_Esases",
                        principalColumn: "Id");
                    table.ForeignKey(
                        name: "FK_Kassalar_Esases_Muessise_Tabelimuessiselers_Muessise_Tabeli~",
                        column: x => x.Muessise_TabelimuessiselerId,
                        principalTable: "Muessise_Tabelimuessiselers",
                        principalColumn: "Id");
                });

            migrationBuilder.CreateTable(
                name: "Senedlerintesdiqlenmesimarsrutu_ModalForms",
                columns: table => new
                {
                    Id = table.Column<Guid>(type: "uuid", nullable: false),
                    Kod = table.Column<string>(type: "text", nullable: true),
                    Adi = table.Column<string>(type: "text", nullable: true),
                    Ustbolme = table.Column<string>(type: "text", nullable: true),
                    Senedinnovu = table.Column<string>(type: "text", nullable: true),
                    Muessise_TabelimuessiselerId = table.Column<Guid>(type: "uuid", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    IsDeleted = table.Column<bool>(type: "boolean", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Senedlerintesdiqlenmesimarsrutu_ModalForms", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Senedlerintesdiqlenmesimarsrutu_ModalForms_Muessise_Tabelim~",
                        column: x => x.Muessise_TabelimuessiselerId,
                        principalTable: "Muessise_Tabelimuessiselers",
                        principalColumn: "Id");
                });

            migrationBuilder.InsertData(
                table: "BolusdurmeBazasis",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("3122f9bb-f922-4517-b963-2fecfdad1907"), "Realizasiyadan gəlirlər və qeyri-realizasiya gəlirləri" },
                    { new Guid("e12e8aac-2ef9-4127-8cd9-785a5e001d62"), "Realizasiyadan gəlirlər" }
                });

            migrationBuilder.InsertData(
                table: "Cinses",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("1382d771-658a-4e75-92de-7bcad520afda"), "Kişi" },
                    { new Guid("739a97d9-1a87-4fec-8127-ce6a8787f4f8"), "Qadın" },
                    { new Guid("96907706-509d-437d-a5d1-50088bd7fd23"), "Orta" }
                });

            migrationBuilder.InsertData(
                table: "Dovriliks",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("1067a01f-7120-4dd3-ba5e-46199fb6c0be"), "Ay" },
                    { new Guid("607b6c7b-8bb9-40ef-a896-99b244f6f161"), "İl" },
                    { new Guid("e4caf0fe-4aa8-400a-adcd-6d5cb509359d"), "Rüb" }
                });

            migrationBuilder.InsertData(
                table: "FealiyyetNovus",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("601ce674-c03b-4341-8604-a90ff4bfb4d9"), "Neft sektoru" },
                    { new Guid("b797cb27-4e0a-45ec-a527-81213061f504"), "Qeyri-Neft sektoru" }
                });

            migrationBuilder.InsertData(
                table: "FerqlerNovus",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("4639bd35-79d0-4910-9086-97bfec9af02b"), "Müvəqqəti fərqlər" },
                    { new Guid("e538edd4-3fb3-4e9f-81f7-b972d7cb9c7a"), "Daimi fərqlər" }
                });

            migrationBuilder.InsertData(
                table: "HerbiUcotKateqoriyasis",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("3444b488-ca50-4246-89bd-9ff6e8c530ef"), "Mütəxəssislər" },
                    { new Guid("8c63180c-0828-4c46-91e2-4644ac6354e8"), "Digər işçilər" },
                    { new Guid("a6afd859-2f1b-4e29-995f-e8b0f1b78219"), "Rəhbərlər" },
                    { new Guid("f006b86c-baa0-4293-9821-b8980aec99c5"), "İşçilər" }
                });

            migrationBuilder.InsertData(
                table: "HesabinNovus",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("2793b627-1175-4f98-8d0f-cdc4f776615e"), "Akreditiv" },
                    { new Guid("2872d11e-edca-422f-b121-c58a55608957"), "Sair" },
                    { new Guid("2917754d-7705-4f72-a692-b2d007e7166f"), "Hesablaşma" },
                    { new Guid("c7057e72-c2d0-48d2-b8b5-1ea9c4ea0b1d"), "Depozit" }
                });

            migrationBuilder.InsertData(
                table: "KesrDereceSayis",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("6435f1a8-66d6-4d33-b6d2-0877935796b2"), "3 işarə" },
                    { new Guid("bc5973b6-c10a-4e14-920d-9cd9abbf5fc1"), "2 işarə" },
                    { new Guid("ed3d0f55-8ad3-4021-ac56-012579e6e946"), "1 işarə" }
                });

            migrationBuilder.InsertData(
                table: "KontragentinNovus",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("02daa7ff-1d2a-4a86-8777-7e0342c3dd4c"), "Hüquqi şəxs" },
                    { new Guid("04822526-afb6-4cbd-a3b8-63d0da359538"), "Hüquqi şəxsin ayrıca (ayrı) struktur bölməsi" },
                    { new Guid("0fd990e6-28e4-4b3f-ada9-d441a33f2d35"), "Fiziki şəxs" },
                    { new Guid("13d1551a-b9be-4334-9ff2-e819cf166179"), "Fərdi sahibkar" },
                    { new Guid("4c1d1624-a45d-4ba2-a945-97af457bf214"), "Hüq. şəxs, AR hüdudları kənarında" }
                });

            migrationBuilder.InsertData(
                table: "Medaxils",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("33cb823d-8eb1-48df-825c-f1ddfa2b749c"), "Pul vasitələri" },
                    { new Guid("40bb0f18-2bc7-4e6f-a6f3-883d9ee63206"), "Nomenklatura" },
                    { new Guid("5200452d-b3fc-42b5-ad48-fc7e81c71e5b"), "Gəlirlər/ Xərclər - Sair aktivlər/ passivlər hərəkətləri" },
                    { new Guid("ccd525c0-9da6-4405-b390-9d0b7823ead1"), "Sair aktivlər/ passivlər" },
                    { new Guid("e33b3639-c669-4694-bd7c-8640b0538a89"), "Gəlirlər/ xərclər" },
                    { new Guid("e65ecc61-4b8a-4f96-91b6-a06c5a71b6c0"), "Kontragentlər" }
                });

            migrationBuilder.InsertData(
                table: "MelumatMenbeyis",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("03d55336-2f74-4512-b2bb-e0d9b9d1525a"), "ƏV amortizasiyası" },
                    { new Guid("043e83ce-e422-4509-a57c-a0494fb2c439"), "Nomenklatura – Nomenklatura hərəkətləri" },
                    { new Guid("0889b7e7-1558-4b70-9890-4c0e4cd303b0"), "Sair xərclər" },
                    { new Guid("1f54eba5-956b-4059-b262-98285ab99523"), "Satışdan gəlir və satışın maya dəyəri" },
                    { new Guid("3ae6160d-e3fb-450b-9242-1cd273639212"), "Kontragent – Gəlirlər/Xərclər hərəkətləri" },
                    { new Guid("42da5df2-0198-4add-a257-27d2033a3734"), "Müştərilər ilə sənədlər üzrə hesablaşmalar" },
                    { new Guid("471a567c-1ea8-4227-b3e6-4ffe8f7038d8"), "ƏV-in dəyəri" },
                    { new Guid("4fb77806-8ac7-4626-857b-b57b3c7dbb4c"), "Gəlirlər/Xərclər – Sair aktivlər/passivlər hərəkətləri" },
                    { new Guid("6a8c1e42-d298-440b-8324-c0ed6c1065b4"), "Təchizatçılar ilə sənədlər üzrə hesablaşmalar" },
                    { new Guid("6b4563df-7d8d-407e-8bc5-65a9fecafa79"), "QMA amortizasiyası" },
                    { new Guid("7b4890d6-21d0-4d00-ad1c-08d85e13d22a"), "ƏDV Alışlar" },
                    { new Guid("85f933ed-9563-4326-8235-461533e2858b"), "Mövcud aktivlər" },
                    { new Guid("8d9b05e3-78d8-4cd8-8b36-5635d61a0e2f"), "Alışlar" },
                    { new Guid("910030b7-940f-4f1d-b30d-63cf1085211e"), "Pul vəsaitləri – Gəlirlər/Xərclər hərəkətləri" },
                    { new Guid("a5b49f84-c5c0-4ac0-bb61-2dd1876aa62e"), "QMA-nın dəyəri" },
                    { new Guid("b4c1c115-75a6-41f7-9e11-82a9afd01338"), "Pul vəsaitləri – Kontragent hərəkətləri" },
                    { new Guid("bb5f6fcf-b8f1-4beb-a1ec-dd98033719be"), "Kontragent – Kontragent hərəkətləri" },
                    { new Guid("df215924-dcb3-4526-9d93-076993f89d6a"), "ƏDV Satışlar" },
                    { new Guid("fa55eeca-a172-462d-a77a-273b5dfb8069"), "Pul vəsaitləri – Pul vəsaitləri hərəkətləri" }
                });

            migrationBuilder.InsertData(
                table: "MesuliyyetRolus",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("1dd2dee4-56e9-47a3-a1e1-3fe28b6a94f2"), "Hesabladı" },
                    { new Guid("65b983fe-d657-4d0f-946e-1188f5f9057a"), "Yoxlama" },
                    { new Guid("88bec090-24ec-45fc-81ce-151f236b8c57"), "İştirak" },
                    { new Guid("e72d776a-355d-49c3-b5d6-4c2f8507c3e3"), "Təsdiq" }
                });

            migrationBuilder.InsertData(
                table: "Mexarics",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("12aacc18-d6da-4c2c-a287-4aa03cf11692"), "Nomenklatura" },
                    { new Guid("42d9269c-c63a-475a-8e59-c4edd3e9cd2e"), "Gəlirlər/ Xərclər - Sair aktivlər/ passivlər hərəkətləri" },
                    { new Guid("5ac1472e-3934-4503-89cb-90f8cdae39e0"), "Kontragentlər" },
                    { new Guid("73cb81ab-a753-4c59-91b0-a4930976659c"), "Sair aktivlər/ passivlər" },
                    { new Guid("7cc1447f-abee-4036-91f1-96b9f0d55f85"), "Gəlirlər/ xərclər" },
                    { new Guid("aec8734f-776d-4eb2-941c-33dad680985e"), "Pul vasitələri" }
                });

            migrationBuilder.InsertData(
                table: "MuhasibatUcotundaHesablamaUsulus",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("5b433f05-b292-4653-8dc2-1b5de328b28f"), "Öhdəlik üsulu" },
                    { new Guid("d1194edf-0b85-43b9-84b0-3136a10ff8b5"), "Normativ üsul" }
                });

            migrationBuilder.InsertData(
                table: "Novs",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("3cb0975d-fbce-48de-8b70-81fcafd10f9f"), "Müstəqil şöbə" },
                    { new Guid("7edf8f4a-b6c1-4f7d-b778-4018882544ca"), "Hüquqi şəxs" },
                    { new Guid("a4d47f32-952e-4cda-bd88-2adc6e1bf5bf"), "Fərdi sahibkar" },
                    { new Guid("f072bb93-d35a-4480-81f8-81bcf4781e08"), "Baş müəssisə" }
                });

            migrationBuilder.InsertData(
                table: "TeskilatiHuquqiFormalars",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("748dfbe4-377b-4d21-a229-2cc46bacd777"), "Qeyri-kommersiya təşkilatı" },
                    { new Guid("7ffe5d71-d00b-4882-b46a-f0039fc2a317"), "Kommersiya təşkilatı" },
                    { new Guid("ac9acec7-c13a-4504-890d-c7ec6dc8f326"), "İdarəetmə qanunu" },
                    { new Guid("ec0e4ff3-06f7-430c-b9ab-fa33b9e3200c"), "Dini qurum" },
                    { new Guid("fc7f1b5a-b769-46a1-bdb3-d993b08ec90d"), "Publik hüquqi şəxs" }
                });

            migrationBuilder.InsertData(
                table: "VegiUcotundaDovriliks",
                columns: new[] { "Id", "Value" },
                values: new object[,]
                {
                    { new Guid("adef37d7-30c5-46bc-acdc-6ee183c019e7"), "Ay" },
                    { new Guid("e39e663b-9bc8-4591-b857-396d04f37c45"), "Rüb" }
                });

            migrationBuilder.CreateIndex(
                name: "IX_Bankhesablari_Esases_HesabinNovuId",
                table: "Bankhesablari_Esases",
                column: "HesabinNovuId");

            migrationBuilder.CreateIndex(
                name: "IX_Bankhesablari_Esases_Muessise_TabelimuessiselerId",
                table: "Bankhesablari_Esases",
                column: "Muessise_TabelimuessiselerId");

            migrationBuilder.CreateIndex(
                name: "IX_Bankhesablari_Esases_ValyutamezenneleriId",
                table: "Bankhesablari_Esases",
                column: "ValyutamezenneleriId");

            migrationBuilder.CreateIndex(
                name: "IX_Catalog69c965fb035ef67479d606ca_Esases_DovrilikId",
                table: "Catalog69c965fb035ef67479d606ca_Esases",
                column: "DovrilikId");

            migrationBuilder.CreateIndex(
                name: "IX_Catalog69c965fb035ef67479d606ca_Esases_FealiyyetNovuId",
                table: "Catalog69c965fb035ef67479d606ca_Esases",
                column: "FealiyyetNovuId");

            migrationBuilder.CreateIndex(
                name: "IX_Catalog69c965fb035ef67479d606ca_Esases_FerqlerNovuId",
                table: "Catalog69c965fb035ef67479d606ca_Esases",
                column: "FerqlerNovuId");

            migrationBuilder.CreateIndex(
                name: "IX_Catalog69c965fb035ef67479d606ca_Esases_MuhasibatUcotundaHes~",
                table: "Catalog69c965fb035ef67479d606ca_Esases",
                column: "MuhasibatUcotundaHesablamaUsuluId");

            migrationBuilder.CreateIndex(
                name: "IX_Catalog69c965fb035ef67479d606ca_Esases_TeskilatiHuquqiForma~",
                table: "Catalog69c965fb035ef67479d606ca_Esases",
                column: "TeskilatiHuquqiFormalarId");

            migrationBuilder.CreateIndex(
                name: "IX_Catalog69c965fb035ef67479d606ca_Esases_VegiUcotundaDovrilik~",
                table: "Catalog69c965fb035ef67479d606ca_Esases",
                column: "VegiUcotundaDovrilikId");

            migrationBuilder.CreateIndex(
                name: "IX_Filiallar_s_ParentId",
                table: "Filiallar_s",
                column: "ParentId");

            migrationBuilder.CreateIndex(
                name: "IX_ImzahuququolanSexsler_Esases_Muessise_TabelimuessiselerId",
                table: "ImzahuququolanSexsler_Esases",
                column: "Muessise_TabelimuessiselerId");

            migrationBuilder.CreateIndex(
                name: "IX_ImzahuququolanSexsler_Esases_Vezifeler_EsasId",
                table: "ImzahuququolanSexsler_Esases",
                column: "Vezifeler_EsasId");

            migrationBuilder.CreateIndex(
                name: "IX_Kassalar_Esases_Catalog69c9533c035ef67479d606c9_EsasId",
                table: "Kassalar_Esases",
                column: "Catalog69c9533c035ef67479d606c9_EsasId");

            migrationBuilder.CreateIndex(
                name: "IX_Kassalar_Esases_Muessise_TabelimuessiselerId",
                table: "Kassalar_Esases",
                column: "Muessise_TabelimuessiselerId");

            migrationBuilder.CreateIndex(
                name: "IX_Kontragentler_Umumimelumats_CinsId",
                table: "Kontragentler_Umumimelumats",
                column: "CinsId");

            migrationBuilder.CreateIndex(
                name: "IX_Kontragentler_Umumimelumats_KontragentinNovuId",
                table: "Kontragentler_Umumimelumats",
                column: "KontragentinNovuId");

            migrationBuilder.CreateIndex(
                name: "IX_Muessise_Tabelimuessiselers_Muessise_UmumimelumatId",
                table: "Muessise_Tabelimuessiselers",
                column: "Muessise_UmumimelumatId");

            migrationBuilder.CreateIndex(
                name: "IX_Muessise_Umumimelumats_NovId",
                table: "Muessise_Umumimelumats",
                column: "NovId");

            migrationBuilder.CreateIndex(
                name: "IX_Senedlerintesdiqlenmesimarsrutu_ModalForms_Muessise_Tabelim~",
                table: "Senedlerintesdiqlenmesimarsrutu_ModalForms",
                column: "Muessise_TabelimuessiselerId");

            migrationBuilder.CreateIndex(
                name: "IX_Tesdiqedensexslerucunrollar_s_MesuliyyetRoluId",
                table: "Tesdiqedensexslerucunrollar_s",
                column: "MesuliyyetRoluId");

            migrationBuilder.CreateIndex(
                name: "IX_Teserrufatemeliyyatlari_Esases_MedaxilId",
                table: "Teserrufatemeliyyatlari_Esases",
                column: "MedaxilId");

            migrationBuilder.CreateIndex(
                name: "IX_Teserrufatemeliyyatlari_Esases_MelumatMenbeyiId",
                table: "Teserrufatemeliyyatlari_Esases",
                column: "MelumatMenbeyiId");

            migrationBuilder.CreateIndex(
                name: "IX_Teserrufatemeliyyatlari_Esases_MexaricId",
                table: "Teserrufatemeliyyatlari_Esases",
                column: "MexaricId");

            migrationBuilder.CreateIndex(
                name: "IX_Teserrufatemeliyyatlari_Esases_Tesnifatkodununkateqoriyasi_~",
                table: "Teserrufatemeliyyatlari_Esases",
                column: "Tesnifatkodununkateqoriyasi_Id");

            migrationBuilder.CreateIndex(
                name: "IX_Valyutalar_Esases_CinsId",
                table: "Valyutalar_Esases",
                column: "CinsId");

            migrationBuilder.CreateIndex(
                name: "IX_Valyutalar_Esases_KesrDereceSayiId",
                table: "Valyutalar_Esases",
                column: "KesrDereceSayiId");

            migrationBuilder.CreateIndex(
                name: "IX_Valyutamezenneleris_Valyutalar_EsasId",
                table: "Valyutamezenneleris",
                column: "Valyutalar_EsasId");

            migrationBuilder.CreateIndex(
                name: "IX_Vezifeler_Esases_HerbiUcotKateqoriyasiId",
                table: "Vezifeler_Esases",
                column: "HerbiUcotKateqoriyasiId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Bankhesablari_Esases");

            migrationBuilder.DropTable(
                name: "Bolme_s");

            migrationBuilder.DropTable(
                name: "BolusdurmeBazasis");

            migrationBuilder.DropTable(
                name: "Budceproqramininkodlari_s");

            migrationBuilder.DropTable(
                name: "Catalog69c965fb035ef67479d606ca_Esases");

            migrationBuilder.DropTable(
                name: "Fealiyyetistiqameti_Esases");

            migrationBuilder.DropTable(
                name: "Filiallar_s");

            migrationBuilder.DropTable(
                name: "Fond_s");

            migrationBuilder.DropTable(
                name: "Funksionaltesnifatmaddesi_s");

            migrationBuilder.DropTable(
                name: "ImzahuququolanSexsler_Esases");

            migrationBuilder.DropTable(
                name: "Inzibatitesnifat_s");

            migrationBuilder.DropTable(
                name: "Kassalar_Esases");

            migrationBuilder.DropTable(
                name: "Kontragentler_Umumimelumats");

            migrationBuilder.DropTable(
                name: "Senedlerintesdiqlenmesimarsrutu_ModalForms");

            migrationBuilder.DropTable(
                name: "Tesdiqedensexslerucunrollar_s");

            migrationBuilder.DropTable(
                name: "Teserrufatemeliyyatlari_Esases");

            migrationBuilder.DropTable(
                name: "TriggerPipelines");

            migrationBuilder.DropTable(
                name: "Triggers");

            migrationBuilder.DropTable(
                name: "HesabinNovus");

            migrationBuilder.DropTable(
                name: "Valyutamezenneleris");

            migrationBuilder.DropTable(
                name: "Dovriliks");

            migrationBuilder.DropTable(
                name: "FealiyyetNovus");

            migrationBuilder.DropTable(
                name: "FerqlerNovus");

            migrationBuilder.DropTable(
                name: "MuhasibatUcotundaHesablamaUsulus");

            migrationBuilder.DropTable(
                name: "TeskilatiHuquqiFormalars");

            migrationBuilder.DropTable(
                name: "VegiUcotundaDovriliks");

            migrationBuilder.DropTable(
                name: "Vezifeler_Esases");

            migrationBuilder.DropTable(
                name: "Catalog69c9533c035ef67479d606c9_Esases");

            migrationBuilder.DropTable(
                name: "KontragentinNovus");

            migrationBuilder.DropTable(
                name: "Muessise_Tabelimuessiselers");

            migrationBuilder.DropTable(
                name: "MesuliyyetRolus");

            migrationBuilder.DropTable(
                name: "Medaxils");

            migrationBuilder.DropTable(
                name: "MelumatMenbeyis");

            migrationBuilder.DropTable(
                name: "Mexarics");

            migrationBuilder.DropTable(
                name: "Tesnifatkodununkateqoriyasi_s");

            migrationBuilder.DropTable(
                name: "Valyutalar_Esases");

            migrationBuilder.DropTable(
                name: "HerbiUcotKateqoriyasis");

            migrationBuilder.DropTable(
                name: "Muessise_Umumimelumats");

            migrationBuilder.DropTable(
                name: "Cinses");

            migrationBuilder.DropTable(
                name: "KesrDereceSayis");

            migrationBuilder.DropTable(
                name: "Novs");
        }
    }
}
