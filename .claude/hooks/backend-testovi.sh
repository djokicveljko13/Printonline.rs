#!/usr/bin/env bash
# Stop hook: kad Claude završi odgovor, pokreće backend testove ako je backend menjan.
# Exit 0 = Claude sme da završi. Exit 2 = blokira završetak, a tekst sa stderr ide Claude-u da popravi.

# Claude Code šalje podatke o događaju kao JSON na ulaz (stdin).
ulaz=$(cat)

cd "$CLAUDE_PROJECT_DIR" || exit 0

# Ima li izmenjenih ili novih .cs fajlova u backend/ koji još nisu commit-ovani?
# Ako nema, nema šta da se proverava i odgovor se završava odmah.
promene=$(git status --porcelain --untracked-files=all -- backend | grep '\.cs$')
if [ -z "$promene" ]; then
  exit 0
fi

izlaz=$(dotnet test backend/PrintOnline.slnx 2>&1)
if [ $? -eq 0 ]; then
  exit 0
fi

# Na Windows-u pokrenut API zaključa svoj .dll, pa build ne može da ga prepiše.
# To nije greška u kodu, zato ne blokiramo, nego samo javimo Veljku.
if echo "$izlaz" | grep -q -E 'MSB3027|MSB3021|locked by|being used by another process'; then
  echo '{"systemMessage": "Backend testovi nisu pokrenuti: API je pokrenut i zaključao je svoj .dll. Zaustavi API i pokreni dotnet test ručno."}'
  exit 0
fi

# Zaštita od petlje: ako je Claude već jednom nastavio zbog ovog hooka (stop_hook_active),
# ne blokiramo ponovo, da se ne vrti u krug. Umesto toga upozoravamo Veljka.
if echo "$ulaz" | grep -q '"stop_hook_active": *true'; then
  echo '{"systemMessage": "PAŽNJA: backend testovi i dalje ne prolaze ni posle pokušaja popravke."}'
  exit 0
fi

echo "Backend testovi ne prolaze (hook .claude/hooks/backend-testovi.sh). Popravi pre nego što završiš:" >&2
echo "$izlaz" | grep -E '\[FAIL\]|Expected|Actual|error|Failed!' >&2
exit 2
