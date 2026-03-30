using System.Collections.Generic;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.BulkDeleteSenedlerintesdiqlenmesimarsrutu_ModalForm;
public sealed record BulkDeleteSenedlerintesdiqlenmesimarsrutu_ModalFormCommand(List<Guid> Ids) : IRequest<Result<int>>;