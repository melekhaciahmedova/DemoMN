using AutoMapper;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.CreateCatalog69c965fb035ef67479d606ca_Esas;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Commands.UpdateCatalog69c965fb035ef67479d606ca_Esas;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.DTOs.Catalog69c965fb035ef67479d606ca_Esas;
using DemoMN.Application.Features.Catalog69c965fb035ef67479d606ca_Esases.Queries.GetCatalog69c965fb035ef67479d606ca_EsasById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Catalog69c965fb035ef67479d606ca_EsasProfile :  Profile
{
    public Catalog69c965fb035ef67479d606ca_EsasProfile()
    {
        CreateMap<Catalog69c965fb035ef67479d606ca_Esas, Catalog69c965fb035ef67479d606ca_EsasDto>().ReverseMap();
        CreateMap<Catalog69c965fb035ef67479d606ca_Esas, CreateCatalog69c965fb035ef67479d606ca_EsasDto>();
        CreateMap<Catalog69c965fb035ef67479d606ca_Esas, GetCatalog69c965fb035ef67479d606ca_EsasByIdQuery>().ReverseMap();
        CreateMap<CreateCatalog69c965fb035ef67479d606ca_EsasCommand, Catalog69c965fb035ef67479d606ca_Esas>().ReverseMap();
        CreateMap<UpdateCatalog69c965fb035ef67479d606ca_EsasCommand, Catalog69c965fb035ef67479d606ca_Esas>().ReverseMap();
        CreateMap<UpdateCatalog69c965fb035ef67479d606ca_EsasCommand, UpdateCatalog69c965fb035ef67479d606ca_EsasDto>().ReverseMap();
        CreateMap<Catalog69c965fb035ef67479d606ca_Esas, UpdateCatalog69c965fb035ef67479d606ca_EsasDto>().ReverseMap();
        CreateMap<CreateCatalog69c965fb035ef67479d606ca_EsasDto, Catalog69c965fb035ef67479d606ca_Esas>().ReverseMap();
        CreateMap<UpdateCatalog69c965fb035ef67479d606ca_EsasDto, Catalog69c965fb035ef67479d606ca_Esas>().ReverseMap();
        CreateMap<BulkCreateCatalog69c965fb035ef67479d606ca_EsasDto, Catalog69c965fb035ef67479d606ca_Esas>().ReverseMap();
    }
}