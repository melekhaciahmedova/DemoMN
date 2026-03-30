using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.CreateSenedlerintesdiqlenmesimarsrutu_ModalForm;
public sealed record CreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand(string Kod, string Adi, string Ustbolme, string Senedinnovu, Guid Muessise_TabelimuessiselerId) : IRequest<Result<CreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto>>;