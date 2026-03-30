using DemoMN.Domain.Entities;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;

namespace DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas
{
    public class Valyutalar_EsasDto
    {
        public Guid Id { get; set; }
        public string? Valyutaninadi { get; set; }
        public string? Reqemsalkod { get; set; }
        public string? Simvolkodu { get; set; }
        public bool? Eliledaxiledilir { get; set; }
        public bool? Internetdenyuklenir { get; set; }
        public bool? Basqavalyutaninmezennesiilebaglidir { get; set; }
        public bool? Dusturuzrehesablanir { get; set; }
        public decimal? Elaveedilmismebleg { get; set; }
        public string? Bir { get; set; }
        public string? Bes { get; set; }
        public string? Iki { get; set; }
        public string? Bir_ { get; set; }
        public string? Iki_ { get; set; }
        public string? Bes_ { get; set; }
        public string? TextBox { get; set; }
        public string? TextBox1 { get; set; }
        public decimal? Mebleginsozleyazilmamisali_Mebleg { get; set; }
        public string? Mebleginsozleyazilmamisali_Mebleginyazilisi { get; set; }
        public Guid CinsId { get; set; }
        public Guid KesrDereceSayiId { get; set; }
        public ICollection<ValyutamezenneleriDto>? Valyutamezenneleris { get; set; }
    }
}