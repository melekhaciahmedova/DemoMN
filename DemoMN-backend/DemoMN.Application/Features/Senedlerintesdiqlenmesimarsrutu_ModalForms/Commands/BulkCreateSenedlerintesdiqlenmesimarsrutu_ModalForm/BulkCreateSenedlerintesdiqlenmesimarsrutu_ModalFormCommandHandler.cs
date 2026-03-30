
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

namespace DemoMN.Application.Features.Senedlerintesdiqlenmesimarsrutu_ModalForms.Commands.BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalForm;

public sealed class BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommandHandler(
    ISenedlerintesdiqlenmesimarsrutu_ModalFormRepository repository,
    IMapper mapper)
    : IRequestHandler<BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand, Result<int>>
{
    public async Task<Result<int>> Handle(
        BulkCreateSenedlerintesdiqlenmesimarsrutu_ModalFormCommand request,
        CancellationToken cancellationToken)
    {
        try
        {
            if (request.Items == null || request.Items.Count == 0)
                return Result<int>.Fail("Items is empty");

            // CreateSenedlerintesdiqlenmesimarsrutu_ModalFormDto -> Senedlerintesdiqlenmesimarsrutu_ModalForm mapping lazımdır (aşağıda profile-a əlavə edirik)
            var entities = request.Items
                .Where(x => x != null)
                .Select(x => mapper.Map<Senedlerintesdiqlenmesimarsrutu_ModalForm>(x))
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
