using AutoMapper;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.CreateSenedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.UpdateSenedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Queries.GetSenedlerintesdiqlenmesimarsrutu_ModalFormById;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Common.Mappings;

public class Senedlerintesdiqlenmesimarsrutu_ModalFormProfile :  Profile
{
    public Senedlerintesdiqlenmesimarsrutu_ModalFormProfile()
    {
        CreateMap<Senedlerintesdiqlenmesimarsrutu_ModalForm, Senedlerintesdiqlenmesimarsrutu_ModalFormDto>().ReverseMap();
        CreateMap<Senedlerintesdiqlenmesimarsrutu_ModalForm, CreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>();
        CreateMap<Senedlerintesdiqlenmesimarsrutu_ModalForm, GetSenedlerintesdiqlenmesimarsrutu_ModalFormByIdQuery>().ReverseMap();
        CreateMap<CreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand, Senedlerintesdiqlenmesimarsrutu_ModalForm>().ReverseMap();
        CreateMap<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand, Senedlerintesdiqlenmesimarsrutu_ModalForm>().ReverseMap();
        CreateMap<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand, UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>().ReverseMap();
        CreateMap<Senedlerintesdiqlenmesimarsrutu_ModalForm, UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>().ReverseMap();
        CreateMap<CreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto, Senedlerintesdiqlenmesimarsrutu_ModalForm>().ReverseMap();
        CreateMap<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormDto, Senedlerintesdiqlenmesimarsrutu_ModalForm>().ReverseMap();
        CreateMap<BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto, Senedlerintesdiqlenmesimarsrutu_ModalForm>().ReverseMap();
    }
}