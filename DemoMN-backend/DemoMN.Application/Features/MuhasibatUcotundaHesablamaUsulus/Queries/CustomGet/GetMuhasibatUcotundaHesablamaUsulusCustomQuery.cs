
        using MediatR;
        using DemoMN.Application.Common.BaseGenerics;
        using DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.DTOs.MuhasibatUcotundaHesablamaUsulu;
        
        namespace DemoMN.Application.Features.MuhasibatUcotundaHesablamaUsulus.Queries.CustomGet;
        
        public sealed record GetMuhasibatUcotundaHesablamaUsulusCustomQuery(
            QueryParams QueryParams,
            string Fields
        ) : IRequest<Result<PagedResult<object>>>;
