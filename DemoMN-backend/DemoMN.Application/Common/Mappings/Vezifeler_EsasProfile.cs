using AutoMapper;
using DemoMN.Application.Features.Vezifeler_Esases.Commands.CreateVezifeler_Esas;
using DemoMN.Application.Features.Vezifeler_Esases.Commands.UpdateVezifeler_Esas;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;
using DemoMN.Application.Features.Vezifeler_Esases.Queries.GetVezifeler_EsasById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Vezifeler_EsasProfile :  Profile
{
    public Vezifeler_EsasProfile()
    {
        CreateMap<Vezifeler_Esas, Vezifeler_EsasDto>().ReverseMap();
        CreateMap<Vezifeler_Esas, CreateVezifeler_EsasDto>();
        CreateMap<Vezifeler_Esas, GetVezifeler_EsasByIdQuery>().ReverseMap();
        CreateMap<CreateVezifeler_EsasCommand, Vezifeler_Esas>().ReverseMap();
        CreateMap<UpdateVezifeler_EsasCommand, Vezifeler_Esas>().ReverseMap();
        CreateMap<UpdateVezifeler_EsasCommand, UpdateVezifeler_EsasDto>().ReverseMap();
        CreateMap<Vezifeler_Esas, UpdateVezifeler_EsasDto>().ReverseMap();
        CreateMap<CreateVezifeler_EsasDto, Vezifeler_Esas>().ReverseMap();
        CreateMap<UpdateVezifeler_EsasDto, Vezifeler_Esas>().ReverseMap();
        CreateMap<BulkCreateVezifeler_EsasDto, Vezifeler_Esas>().ReverseMap();
    }
}