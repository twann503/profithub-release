export function addressContainsFilterNumbers(
  address: string | null,
  filterNumbers?: string[]
): boolean {
  // If no filter is set, include all orders
  if (!filterNumbers || filterNumbers.length === 0) {
    return true
  }

  // If filter is set but no address, exclude this order
  if (!address) {
    return false
  }

  // Extract all numbers from the address
  const addressNumbers = address.match(/\d+/g) || []

  // Clean filter input: trim whitespace, remove empty strings and non-numeric values
  const cleanedFilters = filterNumbers
    .map(f => f.trim())
    .filter(f => f.length > 0)
    .filter(f => /^\d+$/.test(f))

  // If no valid filter numbers after cleaning, include all
  if (cleanedFilters.length === 0) {
    return true
  }

  // Check if any of the filter numbers are found as exact matches in the address numbers
  return cleanedFilters.some(filterNum =>
    addressNumbers.some(addressNum => addressNum === filterNum)
  )
}
