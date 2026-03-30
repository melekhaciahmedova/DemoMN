using AutoMapper;
using DemoMN.Application.Features.Filiallar_s.Commands.CreateFiliallar_;
using DemoMN.Application.Features.Filiallar_s.Commands.UpdateFiliallar_;
using DemoMN.Application.Features.Filiallar_s.DTOs.Filiallar_;
using DemoMN.Application.Features.Filiallar_s.Queries.GetFiliallar_ById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Filiallar_Profile :  Profile
{
    public Filiallar_Profile()
    {
        CreateMap<Filiallar_, Filiallar_Dto>().ReverseMap();
        CreateMap<Filiallar_, CreateFiliallar_Dto>();
        CreateMap<Filiallar_, GetFiliallar_ByIdQuery>().ReverseMap();
        CreateMap<CreateFiliallar_Command, Filiallar_>().ReverseMap();
        CreateMap<UpdateFiliallar_Command, Filiallar_>().ReverseMap();
        CreateMap<UpdateFiliallar_Command, UpdateFiliallar_Dto>().ReverseMap();
        CreateMap<Filiallar_, UpdateFiliallar_Dto>().ReverseMap();
        CreateMap<CreateFiliallar_Dto, Filiallar_>().ReverseMap();
        CreateMap<UpdateFiliallar_Dto, Filiallar_>().ReverseMap();
        CreateMap<BulkCreateFiliallar_Dto, Filiallar_>().ReverseMap();
    }
}