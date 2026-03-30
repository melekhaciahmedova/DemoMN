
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

namespace DemoMN.Application.Features.Catalog69c9533c035ef67479d606c9_Esases.Commands.BulkCreateCatalog69c9533c035ef67479d606c9_Esas;

public sealed class BulkCreateCatalog69c9533c035ef67479d606c9_EsasCommandHandler(
    ICatalog69c9533c035ef67479d606c9_EsasRepository repository,
    IMapper mapper)
    : IRequestHandler<BulkCreateCatalog69c9533c035ef67479d606c9_EsasCommand, Result<int>>
{
    public async Task<Result<int>> Handle(
        BulkCreateCatalog69c9533c035ef67479d606c9_EsasCommand request,
        CancellationToken cancellationToken)
    {
        try
        {
            if (request.Items == null || request.Items.Count == 0)
                return Result<int>.Fail("Items is empty");

            // CreateCatalog69c9533c035ef67479d606c9_EsasDto -> Catalog69c9533c035ef67479d606c9_Esas mapping lazımdır (aşağıda profile-a əlavə edirik)
            var entities = request.Items
                .Where(x => x != null)
                .Select(x => mapper.Map<Catalog69c9533c035ef67479d606c9_Esas>(x))
                .ToList();

            if (entities.Count == 0)
                return Result<int>.Fail("Items is empty");

            await repository.AddRangeAsync(entities, cancellationToken);

            var affected = await repository.SaveAsync(cancellationToken);
            if (affected <= 0)
                return Result<int>.Fail("Insert failed");

            return Result<int>.Ok(entities.Count, message: "Success");
        }
        catch (Exception e)
        {
            return Result<int>.Fail(e.Message);
        }
    }
}
