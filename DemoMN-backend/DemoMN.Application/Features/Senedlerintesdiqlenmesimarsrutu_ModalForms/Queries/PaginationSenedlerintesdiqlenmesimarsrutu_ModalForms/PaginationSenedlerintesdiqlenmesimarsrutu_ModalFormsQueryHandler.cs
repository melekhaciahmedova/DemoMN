using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm;
using AutoMapper;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Queries.PaginationSenedlerintesdiqlenmesimarsrutu_ModalForms;
public sealed class PaginationSenedlerintesdiqlenmesimarsrutu_ModalFormQueryHandler(ISenedlerintesdiqlenmesimarsrutu_ModalFormRepository repository, IMapper mapper) : IRequestHandler<PaginationSenedlerintesdiqlenmesimarsrutu_ModalFormQuery, Result<PagedResult<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>>>
{
    public async Task<Result<PagedResult<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>>> Handle(PaginationSenedlerintesdiqlenmesimarsrutu_ModalFormQuery request, CancellationToken cancellationToken)
    {
        try
        {
            var pagedEntities = await repository.GetPagedAsync(request.QueryParams, cancellationToken);
            var dtoResult = new PagedResult<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>
            {
                Items = pagedEntities.Items.Select(x => mapper.Map<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>(x)).ToList(),
                TotalCount = pagedEntities.TotalCount,
                PageNumber = pagedEntities.PageNumber,
                PageSize = pagedEntities.PageSize
            };
            return Result<PagedResult<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>>.Ok(dtoResult);
        }
        catch (Exception e)
        {
            return Result<PagedResult<Senedlerintesdiqlenmesimarsrutu_ModalFormDto>>.Fail(e.Message);
        }
    }
}