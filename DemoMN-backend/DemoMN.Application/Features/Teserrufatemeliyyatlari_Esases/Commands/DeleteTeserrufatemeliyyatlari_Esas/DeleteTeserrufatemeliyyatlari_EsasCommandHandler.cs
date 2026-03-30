using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.DTOs.Teserrufatemeliyyatlari_Esas;

namespace DemoMN.Application.Features.Teserrufatemeliyyatlari_Esases.Commands.DeleteTeserrufatemeliyyatlari_Esas;
public sealed class DeleteTeserrufatemeliyyatlari_EsasCommandHandler(ITeserrufatemeliyyatlari_EsasRepository repository) : IRequestHandler<DeleteTeserrufatemeliyyatlari_EsasCommand, Result<DeleteTeserrufatemeliyyatlari_EsasDto>>
{
    public async Task<Result<DeleteTeserrufatemeliyyatlari_EsasDto>> Handle(DeleteTeserrufatemeliyyatlari_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteTeserrufatemeliyyatlari_EsasDto>.Fail("Teserrufatemeliyyatlari_Esas not found");
            return Result<DeleteTeserrufatemeliyyatlari_EsasDto>.Ok(new DeleteTeserrufatemeliyyatlari_EsasDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteTeserrufatemeliyyatlari_EsasDto>.Fail(e.Message);
        }
    }
}