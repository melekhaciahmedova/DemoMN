using AutoMapper;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.CreateTesnifatkodununkateqoriyasi_;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Commands.UpdateTesnifatkodununkateqoriyasi_;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.DTOs.Tesnifatkodununkateqoriyasi_;
using DemoMN.Application.Features.Tesnifatkodununkateqoriyasi_s.Queries.GetTesnifatkodununkateqoriyasi_ById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Tesnifatkodununkateqoriyasi_Profile :  Profile
{
    public Tesnifatkodununkateqoriyasi_Profile()
    {
        CreateMap<Tesnifatkodununkateqoriyasi_, Tesnifatkodununkateqoriyasi_Dto>().ReverseMap();
        CreateMap<Tesnifatkodununkateqoriyasi_, CreateTesnifatkodununkateqoriyasi_Dto>();
        CreateMap<Tesnifatkodununkateqoriyasi_, GetTesnifatkodununkateqoriyasi_ByIdQuery>().ReverseMap();
        CreateMap<CreateTesnifatkodununkateqoriyasi_Command, Tesnifatkodununkateqoriyasi_>().ReverseMap();
        CreateMap<UpdateTesnifatkodununkateqoriyasi_Command, Tesnifatkodununkateqoriyasi_>().ReverseMap();
        CreateMap<UpdateTesnifatkodununkateqoriyasi_Command, UpdateTesnifatkodununkateqoriyasi_Dto>().ReverseMap();
        CreateMap<Tesnifatkodununkateqoriyasi_, UpdateTesnifatkodununkateqoriyasi_Dto>().ReverseMap();
        CreateMap<CreateTesnifatkodununkateqoriyasi_Dto, Tesnifatkodununkateqoriyasi_>().ReverseMap();
        CreateMap<UpdateTesnifatkodununkateqoriyasi_Dto, Tesnifatkodununkateqoriyasi_>().ReverseMap();
        CreateMap<BulkCreateTesnifatkodununkateqoriyasi_Dto, Tesnifatkodununkateqoriyasi_>().ReverseMap();
    }
}