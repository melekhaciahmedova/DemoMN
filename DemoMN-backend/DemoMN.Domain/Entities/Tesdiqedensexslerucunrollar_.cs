using DemoMN.Domain.Common;

namespace DemoMN.Domain.Entities;
public class Tesdiqedensexslerucunrollar_ : BaseEntity
{
    public Tesdiqedensexslerucunrollar_()
    {
    }

    public string? Kod { get; set; }
    public string? Capucun { get; set; }
    public bool? Yonlendirmeyeicazeverilir { get; set; }

    public Tesdiqedensexslerucunrollar_(string? kod, string? capucun, bool? yonlendirmeyeicazeverilir)
    {
        Kod = kod;
        Capucun = capucun;
        Yonlendirmeyeicazeverilir = yonlendirmeyeicazeverilir;
    }

    public Guid? MesuliyyetRoluId { get; set; }
    public MesuliyyetRolu? MesuliyyetRolu { get; set; }
}