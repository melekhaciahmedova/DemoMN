using AutoMapper;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.CreateFealiyyetistiqameti_Esas;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.UpdateFealiyyetistiqameti_Esas;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Queries.GetFealiyyetistiqameti_EsasById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Fealiyyetistiqameti_EsasProfile :  Profile
{
    public Fealiyyetistiqameti_EsasProfile()
    {
        CreateMap<Fealiyyetistiqameti_Esas, Fealiyyetistiqameti_EsasDto>().ReverseMap();
        CreateMap<Fealiyyetistiqameti_Esas, CreateFealiyyetistiqameti_EsasDto>();
        CreateMap<Fealiyyetistiqameti_Esas, GetFealiyyetistiqameti_EsasByIdQuery>().ReverseMap();
        CreateMap<CreateFealiyyetistiqameti_EsasCommand, Fealiyyetistiqameti_Esas>().ReverseMap();
        CreateMap<UpdateFealiyyetistiqameti_EsasCommand, Fealiyyetistiqameti_Esas>().ReverseMap();
        CreateMap<UpdateFealiyyetistiqameti_EsasCommand, UpdateFealiyyetistiqameti_EsasDto>().ReverseMap();
        CreateMap<Fealiyyetistiqameti_Esas, UpdateFealiyyetistiqameti_EsasDto>().ReverseMap();
        CreateMap<CreateFealiyyetistiqameti_EsasDto, Fealiyyetistiqameti_Esas>().ReverseMap();
        CreateMap<UpdateFealiyyetistiqameti_EsasDto, Fealiyyetistiqameti_Esas>().ReverseMap();
        CreateMap<BulkCreateFealiyyetistiqameti_EsasDto, Fealiyyetistiqameti_Esas>().ReverseMap();
    }
}