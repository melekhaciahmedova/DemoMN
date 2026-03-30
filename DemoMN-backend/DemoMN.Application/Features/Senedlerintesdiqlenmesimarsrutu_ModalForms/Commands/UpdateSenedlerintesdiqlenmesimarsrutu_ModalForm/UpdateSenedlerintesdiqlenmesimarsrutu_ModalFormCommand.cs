using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.UpdateSenedlerintesdiqlenmesimarsrutu_ModalForm;
public sealed record UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand(Guid Id, string Kod, string Adi, string Ustbolme, string Senedinnovu, Guid Muessise_TabelimuessiselerId) : IRequest<Result<UpdateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>>;