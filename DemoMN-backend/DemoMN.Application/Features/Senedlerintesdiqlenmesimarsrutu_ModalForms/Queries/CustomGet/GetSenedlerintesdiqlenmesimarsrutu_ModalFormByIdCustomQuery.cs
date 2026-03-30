
using MediatR;
using DemoMN.Application.Common.BaseGenerics;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Queries.CustomGet;

public sealed record GetSenedlerintesdiqlenmesimarsrutu_ModalFormByIdCustomQuery(
    Guid Id,
    string Fields
) : IRequest<Result<object>>;
