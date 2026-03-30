using DemoMN.Domain.Entities;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;

namespace DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_
{
    public class Tesnifatkodununkateqoriyasi_Dto
    {
        public Guid Id { get; set; }
        public string? Kod { get; set; }
        public string? Adi { get; set; }
        public ICollection<Teserrufatemeliyyatlari_EsasDto>? Teserrufatemeliyyatlari_Esases { get; set; }
    }
}