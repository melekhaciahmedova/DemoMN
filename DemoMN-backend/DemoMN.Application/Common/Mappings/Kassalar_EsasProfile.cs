using AutoMapper;
using DemoMN.Application.Features.Kassalar_Esases.Commands.CreateKassalar_Esas;
using DemoMN.Application.Features.Kassalar_Esases.Commands.UpdateKassalar_Esas;
using DemoMN.Application.Features.Kassalar_Esases.DTOs.Kassalar_Esas;
using DemoMN.Application.Features.Kassalar_Esases.Queries.GetKassalar_EsasById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Kassalar_EsasProfile :  Profile
{
    public Kassalar_EsasProfile()
    {
        CreateMap<Kassalar_Esas, Kassalar_EsasDto>().ReverseMap();
        CreateMap<Kassalar_Esas, CreateKassalar_EsasDto>();
        CreateMap<Kassalar_Esas, GetKassalar_EsasByIdQuery>().ReverseMap();
        CreateMap<CreateKassalar_EsasCommand, Kassalar_Esas>().ReverseMap();
        CreateMap<UpdateKassalar_EsasCommand, Kassalar_Esas>().ReverseMap();
        CreateMap<UpdateKassalar_EsasCommand, UpdateKassalar_EsasDto>().ReverseMap();
        CreateMap<Kassalar_Esas, UpdateKassalar_EsasDto>().ReverseMap();
        CreateMap<CreateKassalar_EsasDto, Kassalar_Esas>().ReverseMap();
        CreateMap<UpdateKassalar_EsasDto, Kassalar_Esas>().ReverseMap();
        CreateMap<BulkCreateKassalar_EsasDto, Kassalar_Esas>().ReverseMap();
    }
}