
using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;
using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Muessise_Tabelimuessiselers.DTOs.Muessise_Tabelimuessiseler;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Muessise_Tabelimuessiselers.Commands.BulkCreateMuessise_Tabelimuessiseler;

public sealed class BulkCreateMuessise_TabelimuessiselerCommandHandler(
    IMuessise_TabelimuessiselerRepository repository,
    IMapper mapper)
    : IRequestHandler<BulkCreateMuessise_TabelimuessiselerCommand, Result<int>>
{
    public async Task<Result<int>> Handle(
        BulkCreateMuessise_TabelimuessiselerCommand request,
        CancellationToken cancellationToken)
    {
        try
        {
            if (request.Items == null || request.Items.Count == 0)
                return Result<int>.Fail("Items is empty");

            // CreateMuessise_TabelimuessiselerDto -> Muessise_Tabelimuessiseler mapping lazımdır (aşağıda profile-a əlavə edirik)
            var entities = request.Items
                .Where(x => x != null)
                .Select(x => mapper.Map<Muessise_Tabelimuessiseler>(x))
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
