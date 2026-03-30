
using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;
using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.DTOs.Catalog69c9533c035ef67479d606c9_Esas;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.BulkUpdateCatalog69c9533c035ef67479d606c9_Esas;

public sealed class BulkUpdateCatalog69c9533c035ef67479d606c9_EsasCommandHandler(
    ICatalog69c9533c035ef67479d606c9_EsasRepository repository,
    IMapper mapper)
    : IRequestHandler<BulkUpdateCatalog69c9533c035ef67479d606c9_EsasCommand, Result<int>>
{
    public async Task<Result<int>> Handle(
        BulkUpdateCatalog69c9533c035ef67479d606c9_EsasCommand request,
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
