using AutoMapper;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.CreateTeserrufatemeliyyatlari_Esas;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.UpdateTeserrufatemeliyyatlari_Esas;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Queries.GetTeserrufatemeliyyatlari_EsasById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Teserrufatemeliyyatlari_EsasProfile :  Profile
{
    public Teserrufatemeliyyatlari_EsasProfile()
    {
        CreateMap<Teserrufatemeliyyatlari_Esas, Teserrufatemeliyyatlari_EsasDto>().ReverseMap();
        CreateMap<Teserrufatemeliyyatlari_Esas, CreateTeserrufatemeliyyatlari_EsasDto>();
        CreateMap<Teserrufatemeliyyatlari_Esas, GetTeserrufatemeliyyatlari_EsasByIdQuery>().ReverseMap();
        CreateMap<CreateTeserrufatemeliyyatlari_EsasCommand, Teserrufatemeliyyatlari_Esas>().ReverseMap();
        CreateMap<UpdateTeserrufatemeliyyatlari_EsasCommand, Teserrufatemeliyyatlari_Esas>().ReverseMap();
        CreateMap<UpdateTeserrufatemeliyyatlari_EsasCommand, UpdateTeserrufatemeliyyatlari_EsasDto>().ReverseMap();
        CreateMap<Teserrufatemeliyyatlari_Esas, UpdateTeserrufatemeliyyatlari_EsasDto>().ReverseMap();
        CreateMap<CreateTeserrufatemeliyyatlari_EsasDto, Teserrufatemeliyyatlari_Esas>().ReverseMap();
        CreateMap<UpdateTeserrufatemeliyyatlari_EsasDto, Teserrufatemeliyyatlari_Esas>().ReverseMap();
        CreateMap<BulkCreateTeserrufatemeliyyatlari_EsasDto, Teserrufatemeliyyatlari_Esas>().ReverseMap();
    }
}