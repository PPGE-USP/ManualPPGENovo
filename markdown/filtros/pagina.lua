--[[
Referências cruzadas com número de página.

No Markdown, escreva um link interno com a classe .pag:

    (ver item sobre o [PAE](#subsec:pae){.pag})

- No PDF vira:  "ver item sobre o PAE, pág. 21" (com link)
- No HTML vira: um link normal para a seção.
]]

function Link(el)
  if not el.classes:includes('pag') then return nil end
  local alvo = el.target:gsub('^#', '')

  if FORMAT:match('latex') then
    local out = pandoc.List({ pandoc.RawInline('latex', '\\hyperref[' .. alvo .. ']{') })
    out:extend(el.content)
    out:insert(pandoc.RawInline('latex', '}, pág.~\\pageref{' .. alvo .. '}'))
    return out
  end

  el.classes = el.classes:filter(function(c) return c ~= 'pag' end)
  return el
end
