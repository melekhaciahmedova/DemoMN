using AutoMapper;
using DemoMN.Application.Features.Inzibatitesnifat_s.Commands.CreateInzibatitesnifat_;
using DemoMN.Application.Features.Inzibatitesnifat_s.Commands.UpdateInzibatitesnifat_;
using DemoMN.Application.Features.Inzibatitesnifat_s.DTOs.Inzibatitesnifat_;
using DemoMN.Application.Features.Inzibatitesnifat_s.Queries.GetInzibatitesnifat_ById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Inzibatitesnifat_Profile :  Profile
{
    public Inzibatitesnifat_Profile()
    {
        CreateMap<Inzibatitesnifat_, Inzibatitesnifat_Dto>().ReverseMap();
        CreateMap<Inzibatitesnifat_, CreateInzibatitesnifat_Dto>();
        CreateMap<Inzibatitesnifat_, GetInzibatitesnifat_ByIdQuery>().ReverseMap();
        CreateMap<CreateInzibatitesnifat_Command, Inzibatitesnifat_>().ReverseMap();
        CreateMap<UpdateInzibatitesnifat_Command, Inzibatitesnifat_>().ReverseMap();
        CreateMap<UpdateInzibatitesnifat_Command, UpdateInzibatitesnifat_Dto>().ReverseMap();
        CreateMap<Inzibatitesnifat_, UpdateInzibatitesnifat_Dto>().ReverseMap();
        CreateMap<CreateInzibatitesnifat_Dto, Inzibatitesnifat_>().ReverseMap();
        CreateMap<UpdateInzibatitesnifat_Dto, Inzibatitesnifat_>().ReverseMap();
        CreateMap<BulkCreateInzibatitesnifat_Dto, Inzibatitesnifat_>().ReverseMap();
    }
}