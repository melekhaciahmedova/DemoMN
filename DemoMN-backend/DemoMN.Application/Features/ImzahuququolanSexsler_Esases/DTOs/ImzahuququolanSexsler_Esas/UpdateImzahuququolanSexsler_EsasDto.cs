using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas
{
    public class UpdateImzahuququolanSexsler_EsasDto
    {
        public Guid Id { get; set; }
        public string? Nomre { get; set; }
        public string? Kod { get; set; }
        public string? Mesulsexs { get; set; }
        public MuessiseShexs? MuessiseShexs { get; set; }
        public string? Capucunvezifetesviri { get; set; }
        public string? Isadi { get; set; }
        public string? Statcedveliuzrevezife { get; set; }
        public DateOnly? Etibarliliqdovru_Baslama { get; set; }
        public DateOnly? Etibarliliqdovru_Bitme { get; set; }
        public Guid Muessise_TabelimuessiselerId { get; set; }
        public Guid Vezifeler_EsasId { get; set; }
    }
}