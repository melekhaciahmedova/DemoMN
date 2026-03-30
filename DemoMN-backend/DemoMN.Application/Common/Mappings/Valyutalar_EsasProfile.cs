using AutoMapper;
using DemoMN.Application.Features.Valyutalar_Esases.Commands.CreateValyutalar_Esas;
using DemoMN.Application.Features.Valyutalar_Esases.Commands.UpdateValyutalar_Esas;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;
using DemoMN.Application.Features.Valyutalar_Esases.Queries.GetValyutalar_EsasById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Valyutalar_EsasProfile :  Profile
{
    public Valyutalar_EsasProfile()
    {
        CreateMap<Valyutalar_Esas, Valyutalar_EsasDto>().ReverseMap();
        CreateMap<Valyutalar_Esas, CreateValyutalar_EsasDto>();
        CreateMap<Valyutalar_Esas, GetValyutalar_EsasByIdQuery>().ReverseMap();
        CreateMap<CreateValyutalar_EsasCommand, Valyutalar_Esas>().ReverseMap();
        CreateMap<UpdateValyutalar_EsasCommand, Valyutalar_Esas>().ReverseMap();
        CreateMap<UpdateValyutalar_EsasCommand, UpdateValyutalar_EsasDto>().ReverseMap();
        CreateMap<Valyutalar_Esas, UpdateValyutalar_EsasDto>().ReverseMap();
        CreateMap<CreateValyutalar_EsasDto, Valyutalar_Esas>().ReverseMap();
        CreateMap<UpdateValyutalar_EsasDto, Valyutalar_Esas>().ReverseMap();
        CreateMap<BulkCreateValyutalar_EsasDto, Valyutalar_Esas>().ReverseMap();
    }
}