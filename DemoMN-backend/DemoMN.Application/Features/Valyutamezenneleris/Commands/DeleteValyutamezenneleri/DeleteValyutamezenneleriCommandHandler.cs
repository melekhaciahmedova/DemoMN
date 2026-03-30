using MediatR;
using DemoMN.Application.Common.BaseGenerics;
using DemoMN.Application.Common.Interfaces.Repositories;
using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;

namespace DemoMN.Application.Features.Valyutamezenneleris.Commands.DeleteValyutamezenneleri;
public sealed class DeleteValyutamezenneleriCommandHandler(IValyutamezenneleriRepository repository) : IRequestHandler<DeleteValyutamezenneleriCommand, Result<DeleteValyutamezenneleriDto>>
{
    public async Task<Result<DeleteValyutamezenneleriDto>> Handle(DeleteValyutamezenneleriCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var deleted = await repository.DeleteAsync(request.Id, cancellationToken);
            if (!deleted)
                return Result<DeleteValyutamezenneleriDto>.Fail("Valyutamezenneleri not found");
            return Result<DeleteValyutamezenneleriDto>.Ok(new DeleteValyutamezenneleriDto { Id = request.Id }, "Success");
        }
        catch (Exception e)
        {
            return Result<DeleteValyutamezenneleriDto>.Fail(e.Message);
        }
    }
}