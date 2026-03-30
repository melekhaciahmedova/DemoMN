using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Bankhesablari_Esases.DTOs.Bankhesablari_Esas;

namespace DemoMN.Application.Features.Bankhesablari_Esases.Commands.DeleteBankhesablari_Esas;
public sealed class DeleteBankhesablari_EsasCommandHandler(IBankhesablari_EsasRepository repository) : IRequestHandler<DeleteBankhesablari_EsasCommand, Result<DeleteBankhesablari_EsasDto>>
{
    public async Task<Result<DeleteBankhesablari_EsasDto>> Handle(DeleteBankhesablari_EsasCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteBankhesablari_EsasDto>.Fail("Bankhesablari_Esas not found");
            return Result<DeleteBankhesablari_EsasDto>.Ok(new DeleteBankhesablari_EsasDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteBankhesablari_EsasDto>.Fail(e.Message);
        }
    }
}