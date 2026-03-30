using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Vezifeler_Esases.DTOs.Vezifeler_Esas;

namespace DemoMN.Application.Features.Vezifeler_Esases.Commands.DeleteVezifeler_Esas;
public sealed class DeleteVezifeler_EsasCommandHandler(IVezifeler_EsasRepository repository) : IRequestHandler<DeleteVezifeler_EsasCommand, Result<DeleteVezifeler_EsasDto>>
{
    public async Task<Result<DeleteVezifeler_EsasDto>> Handle(DeleteVezifeler_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteVezifeler_EsasDto>.Fail("Vezifeler_Esas not found");
            return Result<DeleteVezifeler_EsasDto>.Ok(new DeleteVezifeler_EsasDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteVezifeler_EsasDto>.Fail(e.Message);
        }
    }
}