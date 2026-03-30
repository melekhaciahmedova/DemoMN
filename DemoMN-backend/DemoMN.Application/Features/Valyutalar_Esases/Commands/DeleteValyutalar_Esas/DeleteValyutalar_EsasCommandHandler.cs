using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Valyutalar_Esases.DTOs.Valyutalar_Esas;

namespace DemoMN.Application.Features.Valyutalar_Esases.Commands.DeleteValyutalar_Esas;
public sealed class DeleteValyutalar_EsasCommandHandler(IValyutalar_EsasRepository repository) : IRequestHandler<DeleteValyutalar_EsasCommand, Result<DeleteValyutalar_EsasDto>>
{
    public async Task<Result<DeleteValyutalar_EsasDto>> Handle(DeleteValyutalar_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteValyutalar_EsasDto>.Fail("Valyutalar_Esas not found");
            return Result<DeleteValyutalar_EsasDto>.Ok(new DeleteValyutalar_EsasDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteValyutalar_EsasDto>.Fail(e.Message);
        }
    }
}