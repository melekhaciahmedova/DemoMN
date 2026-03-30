using AutoMapper;
using DemoMN.Application.Features.Bolme_s.Commands.CreateBolme_;
using DemoMN.Application.Features.Bolme_s.Commands.UpdateBolme_;
using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;
using DemoMN.Application.Features.Bolme_s.Queries.GetBolme_ById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Bolme_Profile :  Profile
{
    public Bolme_Profile()
    {
        CreateMap<Bolme_, Bolme_Dto>().ReverseMap();
        CreateMap<Bolme_, CreateBolme_Dto>();
        CreateMap<Bolme_, GetBolme_ByIdQuery>().ReverseMap();
        CreateMap<CreateBolme_Command, Bolme_>().ReverseMap();
        CreateMap<UpdateBolme_Command, Bolme_>().ReverseMap();
        CreateMap<UpdateBolme_Command, UpdateBolme_Dto>().ReverseMap();
        CreateMap<Bolme_, UpdateBolme_Dto>().ReverseMap();
        CreateMap<CreateBolme_Dto, Bolme_>().ReverseMap();
        CreateMap<UpdateBolme_Dto, Bolme_>().ReverseMap();
        CreateMap<BulkCreateBolme_Dto, Bolme_>().ReverseMap();
    }
}