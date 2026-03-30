
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.Bolme_s.DTOs.Bolme_;
        
        namespace DemoMN.Application.Features.Bolme_s.Queries.CustomGet;
        
        public sealed record GetBolme_sCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
