export function formatCurrency(value: number | null) {
  if (value === null) {
    return "가격 정보 없음";
  }

  return new Intl.NumberFormat("ko-KR", {
    style: "currency",
    currency: "KRW",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatCompactCurrency(value: number | null) {
  if (value === null) {
    return "금액 정보 없음";
  }

  if (value >= 100_000_000) {
    return `${trimDecimal(value / 100_000_000)}억 원`;
  }

  if (value >= 10_000) {
    return `${trimDecimal(value / 10_000)}만 원`;
  }

  return `${value.toLocaleString("ko-KR")}원`;
}

export function formatDiscount(value: number) {
  return `-${value}%`;
}

export function resolvePriceLabel(value: number | null) {
  if (value === null) {
    return "원가 정보 없음";
  }

  return `정가 ${formatCurrency(value)}`;
}

function trimDecimal(value: number) {
  const rounded = Math.round(value * 10) / 10;

  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}
