using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Bolme_s.DTOs.Bolme_
{
    public class UpdateBolme_Dto
    {
        public Guid Id { get; set; }
        public string? Kod { get; set; }
        public string? Bolme { get; set; }
        public bool? Registerehereketedilmesin { get; set; }
        public string? Tesviriad { get; set; }
    }
}