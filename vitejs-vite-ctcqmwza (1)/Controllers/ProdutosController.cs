using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SeuProjeto.Data;
using SeuProjeto.Models;

namespace SeuProjeto.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProdutosController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ProdutosController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Produtos
        [HttpGet]
        public async Task<ActionResult<IEnumerable<object>>> GetProdutos()
        {
            // Retorna os produtos com o Nome do Cliente (JOIN), conforme a imagem de produtos
            return await _context.Produtos
                .Include(p => p.Cliente)
                .Select(p => new {
                    p.Id,
                    ClienteNome = p.Cliente.Nome, // Nome do cliente que aparece na primeira coluna
                    p.Nome,
                    p.Valor,
                    p.Disponivel
                }).ToListAsync();
        }

        // POST: api/Produtos
        [HttpPost]
        public async Task<ActionResult<Produto>> PostProduto(Produto produto)
        {
            _context.Produtos.Add(produto);
            await _context.SaveChangesAsync();
            return Ok(produto);
        }
    }
}