# Como subir o site no Vercel

## 1. Colocar o código no GitHub
1. Entre em github.com (crie uma conta se não tiver).
2. Clique em **+** (no canto superior direito) → **New repository**.
3. Dê um nome, por exemplo `onibus-irara`. Pode deixar como está e clique **Create repository**.
4. Na página do repositório vazio, clique no link **uploading an existing file**.
5. Arraste o **conteúdo** desta pasta para a janela (selecione tudo lá dentro, não a pasta). Espere carregar e clique **Commit changes**.

## 2. Publicar no Vercel
1. Entre em vercel.com e faça login com a mesma conta do GitHub.
2. Clique em **Add New...** → **Project**.
3. Procure o repositório `onibus-irara` e clique **Import**.
4. Não precisa mexer em nada: o Vercel já sabe como construir o site. Clique **Deploy**.
5. Em ~1 minuto aparece o endereço, tipo `onibus-irara.vercel.app`.

## 3. Trocar os roteiros depois
1. No site, abra **Atualizar roteiros a partir da planilha**, cole a planilha e clique **Baixar arquivo**.
2. No GitHub, abra a pasta `src/data`, clique em `itinerarios.json`, clique no lápis, apague tudo e cole o conteúdo do arquivo baixado. Clique **Commit changes**.
3. O Vercel publica sozinho de novo. Não precisa refazer nada.
