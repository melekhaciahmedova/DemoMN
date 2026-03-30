
using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;
using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.DTOs.Senedlerintesdiqlenmesimarsrutu_ModalForm;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.BulkUpdateSenedlerintesdiqlenmesimarsrutu_ModalForm;

public sealed class BulkUpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommandHandler(
    ISenedlerintesdiqlenmesimarsrutu_ModalFormRepository repository,
    IMapper mapper)
    : IRequestHandler<BulkUpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand, Result<int>>
{
    public async Task<Result<int>> Handle(
        BulkUpdateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand request,
        CancellationToken cancellationToken)
    {
        try
        {
            if (request.Items == null || request.Items.Count == 0)
                return Result<int>.Fail("Items is empty");

            // Id-ləri çıxar
            var ids = request.Items
                .Where(x => x != null)
                .Select(x => x.Id)
                .Distinct()
                .ToList();

            if (ids.Count == 0)
                return Result<int>.Fail("Ids is empty");

            // Mövcud entity-ləri DB-dən bir dəfə götür
            var entities = await repository.GetByIdsAsync(ids, cancellationToken);

            // Dictionary: Id -> Entity
            var dict = entities.ToDictionary(x => x.Id);

            var updated = 0;

            foreach (var dto in request.Items)
            {
                if (dto == null) continue;

                if (!dict.TryGetValue(dto.Id, out var entity))
                    continue; // tapılmayanları skip edirik

                // dto -> mövcud entity (in-place map)
                mapper.Map(dto, entity);

                // UpdatedAt base field varsa
                try { entity.UpdatedAt = DateTime.Now; } catch { }

                updated++;
            }

            if (updated == 0)
                return Result<int>.Fail("No entities updated");

            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<int>.Fail("Update failed");

            return Result<int>.Ok(updated, message: "Success");
        }
        catch (Exception e)
        {
            return Result<int>.Fail(e.Message);
        }
    }
}
