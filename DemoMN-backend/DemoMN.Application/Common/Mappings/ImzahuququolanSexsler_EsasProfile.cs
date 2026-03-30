using AutoMapper;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.CreateImzahuququolanSexsler_Esas;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Commands.UpdateImzahuququolanSexsler_Esas;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.DTOs.ImzahuququolanSexsler_Esas;
using DemoMN.Application.Features.ImzahuququolanSexsler_Esases.Queries.GetImzahuququolanSexsler_EsasById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class ImzahuququolanSexsler_EsasProfile :  Profile
{
    public ImzahuququolanSexsler_EsasProfile()
    {
        CreateMap<ImzahuququolanSexsler_Esas, ImzahuququolanSexsler_EsasDto>().ReverseMap();
        CreateMap<ImzahuququolanSexsler_Esas, CreateImzahuququolanSexsler_EsasDto>();
        CreateMap<ImzahuququolanSexsler_Esas, GetImzahuququolanSexsler_EsasByIdQuery>().ReverseMap();
        CreateMap<CreateImzahuququolanSexsler_EsasCommand, ImzahuququolanSexsler_Esas>().ReverseMap();
        CreateMap<UpdateImzahuququolanSexsler_EsasCommand, ImzahuququolanSexsler_Esas>().ReverseMap();
        CreateMap<UpdateImzahuququolanSexsler_EsasCommand, UpdateImzahuququolanSexsler_EsasDto>().ReverseMap();
        CreateMap<ImzahuququolanSexsler_Esas, UpdateImzahuququolanSexsler_EsasDto>().ReverseMap();
        CreateMap<CreateImzahuququolanSexsler_EsasDto, ImzahuququolanSexsler_Esas>().ReverseMap();
        CreateMap<UpdateImzahuququolanSexsler_EsasDto, ImzahuququolanSexsler_Esas>().ReverseMap();
        CreateMap<BulkCreateImzahuququolanSexsler_EsasDto, ImzahuququolanSexsler_Esas>().ReverseMap();
    }
}