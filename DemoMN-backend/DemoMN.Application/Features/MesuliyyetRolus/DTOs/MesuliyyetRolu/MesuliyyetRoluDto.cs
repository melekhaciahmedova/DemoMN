using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;

namespace DemoMN.Application.Features.MesuliyyetRolus.DTOs.MesuliyyetRolu;
public class MesuliyyetRoluDto
{
    public Guid Id { get; set; }
    public string Value { get; set; }
    public ICollection<Tesdiqedensexslerucunrollar_Dto>? Tesdiqedensexslerucunrollar_s { get; set; }
}