using AutoMapper;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.CreateTesdiqedensexslerucunrollar_;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Commands.UpdateTesdiqedensexslerucunrollar_;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.DTOs.Tesdiqedensexslerucunrollar_;
using DemoMN.Application.Features.Tesdiqedensexslerucunrollar_s.Queries.GetTesdiqedensexslerucunrollar_ById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Tesdiqedensexslerucunrollar_Profile :  Profile
{
    public Tesdiqedensexslerucunrollar_Profile()
    {
        CreateMap<Tesdiqedensexslerucunrollar_, Tesdiqedensexslerucunrollar_Dto>().ReverseMap();
        CreateMap<Tesdiqedensexslerucunrollar_, CreateTesdiqedensexslerucunrollar_Dto>();
        CreateMap<Tesdiqedensexslerucunrollar_, GetTesdiqedensexslerucunrollar_ByIdQuery>().ReverseMap();
        CreateMap<CreateTesdiqedensexslerucunrollar_Command, Tesdiqedensexslerucunrollar_>().ReverseMap();
        CreateMap<UpdateTesdiqedensexslerucunrollar_Command, Tesdiqedensexslerucunrollar_>().ReverseMap();
        CreateMap<UpdateTesdiqedensexslerucunrollar_Command, UpdateTesdiqedensexslerucunrollar_Dto>().ReverseMap();
        CreateMap<Tesdiqedensexslerucunrollar_, UpdateTesdiqedensexslerucunrollar_Dto>().ReverseMap();
        CreateMap<CreateTesdiqedensexslerucunrollar_Dto, Tesdiqedensexslerucunrollar_>().ReverseMap();
        CreateMap<UpdateTesdiqedensexslerucunrollar_Dto, Tesdiqedensexslerucunrollar_>().ReverseMap();
        CreateMap<BulkCreateTesdiqedensexslerucunrollar_Dto, Tesdiqedensexslerucunrollar_>().ReverseMap();
    }
}