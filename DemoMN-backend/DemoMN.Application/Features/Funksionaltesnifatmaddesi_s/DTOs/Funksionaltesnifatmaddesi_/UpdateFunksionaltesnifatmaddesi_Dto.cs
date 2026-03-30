using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Funksionaltesnifatmaddesi_s.DTOs.Funksionaltesnifatmaddesi_
{
    public class UpdateFunksionaltesnifatmaddesi_Dto
    {
        public Guid Id { get; set; }
        public string? Madde { get; set; }
        public string? Budceseviyyesininkodu { get; set; }
        public decimal? ArdicilliqCapformaucun { get; set; }
        public string? Tesviri { get; set; }
        public string? Ustbolme { get; set; }
    }
}