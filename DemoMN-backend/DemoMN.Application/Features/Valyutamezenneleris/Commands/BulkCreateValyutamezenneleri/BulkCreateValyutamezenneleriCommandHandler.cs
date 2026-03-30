
using System;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Generic;
using AutoMapper;
using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;
using DemoMN.Domain.Entities;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.BulkCreateValyutamezenneleri;

public sealed class BulkCreateValyutamezenneleriCommandHandler(
    IValyutamezenneleriRepository repository,
    IMapper mapper)
    : IRequestHandler<BulkCreateValyutamezenneleriCommand, Result<int>>
{
    public async Task<Result<int>> Handle(
        BulkCreateValyutamezenneleriCommand request,
        CancellationToken cancellationToken)
    {
        try
        {
            if (request.Items == null || request.Items.Count == 0)
                return Result<int>.Fail("Items is empty");

            // CreateValyutamezenneleriDto -> Valyutamezenneleri mapping lazımdır (aşağıda profile-a əlavə edirik)
            var entities = request.Items
                .Where(x => x != null)
                .Select(x => mapper.Map<Valyutamezenneleri>(x))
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
