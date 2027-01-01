-- Campaña de la que llega cada lead: parámetros utm_ de la dirección de entrada,
-- p. ej. utm_source=google, utm_campaign=cordoba-erp, utm_term=erp córdoba
ALTER TABLE leads ADD COLUMN campana TEXT;
