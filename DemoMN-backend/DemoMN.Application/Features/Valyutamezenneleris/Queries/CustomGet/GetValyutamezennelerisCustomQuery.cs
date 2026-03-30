
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Valyutamezenneleris.DTOs.Valyutamezenneleri;
        
        namespace DemoMN.Application.Features.Valyutamezenneleris.Queries.CustomGet;
        
        public sealed record GetValyutamezennelerisCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
