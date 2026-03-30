using AutoMapper;
using DemoMN.Application.Features.Fond_s.Commands.CreateFond_;
using DemoMN.Application.Features.Fond_s.Commands.UpdateFond_;
using DemoMN.Application.Features.Fond_s.DTOs.Fond_;
using DemoMN.Application.Features.Fond_s.Queries.GetFond_ById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Fond_Profile :  Profile
{
    public Fond_Profile()
    {
        CreateMap<Fond_, Fond_Dto>().ReverseMap();
        CreateMap<Fond_, CreateFond_Dto>();
        CreateMap<Fond_, GetFond_ByIdQuery>().ReverseMap();
        CreateMap<CreateFond_Command, Fond_>().ReverseMap();
        CreateMap<UpdateFond_Command, Fond_>().ReverseMap();
        CreateMap<UpdateFond_Command, UpdateFond_Dto>().ReverseMap();
        CreateMap<Fond_, UpdateFond_Dto>().ReverseMap();
        CreateMap<CreateFond_Dto, Fond_>().ReverseMap();
        CreateMap<UpdateFond_Dto, Fond_>().ReverseMap();
        CreateMap<BulkCreateFond_Dto, Fond_>().ReverseMap();
    }
}