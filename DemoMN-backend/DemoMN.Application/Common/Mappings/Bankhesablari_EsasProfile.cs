using AutoMapper;
using DemoMN.Application.Features.Bankhesablari_Esases.Commands.CreateBankhesablari_Esas;
using DemoMN.Application.Features.Bankhesablari_Esases.Commands.UpdateBankhesablari_Esas;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;
using DemoMN.Application.Features.Bankhesablari_Esases.Queries.GetBankhesablari_EsasById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Bankhesablari_EsasProfile :  Profile
{
    public Bankhesablari_EsasProfile()
    {
        CreateMap<Bankhesablari_Esas, Bankhesablari_EsasDto>().ReverseMap();
        CreateMap<Bankhesablari_Esas, CreateBankhesablari_EsasDto>();
        CreateMap<Bankhesablari_Esas, GetBankhesablari_EsasByIdQuery>().ReverseMap();
        CreateMap<CreateBankhesablari_EsasCommand, Bankhesablari_Esas>().ReverseMap();
        CreateMap<UpdateBankhesablari_EsasCommand, Bankhesablari_Esas>().ReverseMap();
        CreateMap<UpdateBankhesablari_EsasCommand, UpdateBankhesablari_EsasDto>().ReverseMap();
        CreateMap<Bankhesablari_Esas, UpdateBankhesablari_EsasDto>().ReverseMap();
        CreateMap<CreateBankhesablari_EsasDto, Bankhesablari_Esas>().ReverseMap();
        CreateMap<UpdateBankhesablari_EsasDto, Bankhesablari_Esas>().ReverseMap();
        CreateMap<BulkCreateBankhesablari_EsasDto, Bankhesablari_Esas>().ReverseMap();
    }
}