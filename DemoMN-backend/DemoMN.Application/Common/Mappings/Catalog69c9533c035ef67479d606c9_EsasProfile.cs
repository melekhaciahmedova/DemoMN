using AutoMapper;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.CreateCatalog69c9533c035ef67479d606c9_Esas;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.UpdateCatalog69c9533c035ef67479d606c9_Esas;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Queries.GetCatalog69c9533c035ef67479d606c9_EsasById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Catalog69c9533c035ef67479d606c9_EsasProfile :  Profile
{
    public Catalog69c9533c035ef67479d606c9_EsasProfile()
    {
        CreateMap<Catalog69c9533c035ef67479d606c9_Esas, Catalog69c9533c035ef67479d606c9_EsasDto>().ReverseMap();
        CreateMap<Catalog69c9533c035ef67479d606c9_Esas, CreateCatalog69c9533c035ef67479d606c9_EsasDto>();
        CreateMap<Catalog69c9533c035ef67479d606c9_Esas, GetCatalog69c9533c035ef67479d606c9_EsasByIdQuery>().ReverseMap();
        CreateMap<CreateCatalog69c9533c035ef67479d606c9_EsasCommand, Catalog69c9533c035ef67479d606c9_Esas>().ReverseMap();
        CreateMap<UpdateCatalog69c9533c035ef67479d606c9_EsasCommand, Catalog69c9533c035ef67479d606c9_Esas>().ReverseMap();
        CreateMap<UpdateCatalog69c9533c035ef67479d606c9_EsasCommand, UpdateCatalog69c9533c035ef67479d606c9_EsasDto>().ReverseMap();
        CreateMap<Catalog69c9533c035ef67479d606c9_Esas, UpdateCatalog69c9533c035ef67479d606c9_EsasDto>().ReverseMap();
        CreateMap<CreateCatalog69c9533c035ef67479d606c9_EsasDto, Catalog69c9533c035ef67479d606c9_Esas>().ReverseMap();
        CreateMap<UpdateCatalog69c9533c035ef67479d606c9_EsasDto, Catalog69c9533c035ef67479d606c9_Esas>().ReverseMap();
        CreateMap<BulkCreateCatalog69c9533c035ef67479d606c9_EsasDto, Catalog69c9533c035ef67479d606c9_Esas>().ReverseMap();
    }
}