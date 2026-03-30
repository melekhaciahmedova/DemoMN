using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Fealiyyetistiqameti_Esases.DTOs.Fealiyyetistiqameti_Esas;

namespace DemoMN.Application.Features.Fealiyyetistiqameti_Esases.Commands.DeleteFealiyyetistiqameti_Esas;
public sealed class DeleteFealiyyetistiqameti_EsasCommandHandler(IFealiyyetistiqameti_EsasRepository repository) : IRequestHandler<DeleteFealiyyetistiqameti_EsasCommand, Result<DeleteFealiyyetistiqameti_EsasDto>>
{
    public async Task<Result<DeleteFealiyyetistiqameti_EsasDto>> Handle(DeleteFealiyyetistiqameti_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteFealiyyetistiqameti_EsasDto>.Fail("Fealiyyetistiqameti_Esas not found");
            return Result<DeleteFealiyyetistiqameti_EsasDto>.Ok(new DeleteFealiyyetistiqameti_EsasDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteFealiyyetistiqameti_EsasDto>.Fail(e.Message);
        }
    }
}