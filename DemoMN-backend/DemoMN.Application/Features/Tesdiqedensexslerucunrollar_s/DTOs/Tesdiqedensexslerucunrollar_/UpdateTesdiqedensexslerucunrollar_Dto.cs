using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_
{
    public class UpdateTesdiqedensexslerucunrollar_Dto
    {
        public Guid Id { get; set; }
        public string? Kod { get; set; }
        public string? Capucun { get; set; }
        public bool? Yonlendirmeyeicazeverilir { get; set; }
        public Guid MesuliyyetRoluId { get; set; }
    }
}