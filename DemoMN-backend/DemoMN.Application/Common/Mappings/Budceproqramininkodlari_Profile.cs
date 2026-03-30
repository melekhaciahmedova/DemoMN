using AutoMapper;
using DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.CreateBudceproqramininkodlari_;
using DemoMN.Application.Features.Budceproqramininkodlari_s.Commands.UpdateBudceproqramininkodlari_;
using DemoMN.Application.Features.Budceproqramininkodlari_s.DTOs.Budceproqramininkodlari_;
using DemoMN.Application.Features.Budceproqramininkodlari_s.Queries.GetBudceproqramininkodlari_ById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Budceproqramininkodlari_Profile :  Profile
{
    public Budceproqramininkodlari_Profile()
    {
        CreateMap<Budceproqramininkodlari_, Budceproqramininkodlari_Dto>().ReverseMap();
        CreateMap<Budceproqramininkodlari_, CreateBudceproqramininkodlari_Dto>();
        CreateMap<Budceproqramininkodlari_, GetBudceproqramininkodlari_ByIdQuery>().ReverseMap();
        CreateMap<CreateBudceproqramininkodlari_Command, Budceproqramininkodlari_>().ReverseMap();
        CreateMap<UpdateBudceproqramininkodlari_Command, Budceproqramininkodlari_>().ReverseMap();
        CreateMap<UpdateBudceproqramininkodlari_Command, UpdateBudceproqramininkodlari_Dto>().ReverseMap();
        CreateMap<Budceproqramininkodlari_, UpdateBudceproqramininkodlari_Dto>().ReverseMap();
        CreateMap<CreateBudceproqramininkodlari_Dto, Budceproqramininkodlari_>().ReverseMap();
        CreateMap<UpdateBudceproqramininkodlari_Dto, Budceproqramininkodlari_>().ReverseMap();
        CreateMap<BulkCreateBudceproqramininkodlari_Dto, Budceproqramininkodlari_>().ReverseMap();
    }
}