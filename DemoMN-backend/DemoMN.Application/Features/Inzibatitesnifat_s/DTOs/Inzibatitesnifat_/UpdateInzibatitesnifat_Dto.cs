using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_
{
    public class UpdateInzibatitesnifat_Dto
    {
        public Guid Id { get; set; }
        public string? Kod { get; set; }
        public string? Adi { get; set; }
        public string? Tesviri { get; set; }
    }
}