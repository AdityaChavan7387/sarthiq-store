out="$HOME/Projects/Clothing Store/clothing-store/public/products"
mkdir -p "$out"
while read -r n name; do
  files=("$n".*)
  if [[ -e ${files[0]} ]]; then
    magick "${files[0]}" -auto-orient -resize '2000x1600>' -strip -quality 82 "$out/$name.jpg" && echo "OK $n -> $name"
  else
    echo "MISSING $n"
  fi
done <<EOF
1 men-jacket-denim
2 men-top-flannel
4 women-pants-floral
5 women-pants-chambray
6 women-pants-cargo
7 women-shoes-sneakers
8 men-pants-cargo
10 women-ethnic-kurta
12 hero-banner
14 men-top-tees
15 women-jacket-red
16 women-top-knit
17 women-jacket-white
18 men-jacket-bomber
19 men-pants-jeans
EOF