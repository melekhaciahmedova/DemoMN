using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas
{
    public class UpdateTeserrufatemeliyyatlari_EsasDto
    {
        public Guid Id { get; set; }
        public string? Adi { get; set; }
        public string? Tamadi { get; set; }
        public string? Teserrufatemeliyyatlari { get; set; }
        public bool? Istifadeet_Budcelesmede { get; set; }
        public bool? Istifadeet_Beynelxalqucotda { get; set; }
        public bool? Istifadeet_Secimucun { get; set; }
        public bool? Istifadeet_Senedlerreyestrinde { get; set; }
        public bool? Istifadeet_Girismehdudiyyetleriucun { get; set; }
        public Guid Tesnifatkodununkateqoriyasi_Id { get; set; }
        public Guid MelumatMenbeyiId { get; set; }
        public Guid MedaxilId { get; set; }
        public Guid MexaricId { get; set; }
    }
}