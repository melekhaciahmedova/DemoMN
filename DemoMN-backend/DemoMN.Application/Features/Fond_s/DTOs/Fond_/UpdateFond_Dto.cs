using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Fond_s.DTOs.Fond_
{
    public class UpdateFond_Dto
    {
        public Guid Id { get; set; }
        public string? Kod { get; set; }
        public string? Adi { get; set; }
    }
}