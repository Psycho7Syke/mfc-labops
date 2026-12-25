# Scientific and measurement notes

This document explains how to interpret the illustrative values shown in MFC LabOps. It does not certify or report real experimental measurements.

## Voltage

- **Open-circuit voltage (OCV)** is measured when no external load is connected.
- **Loaded voltage** is measured while current is drawn through a load.
- These values are not interchangeable. Record the measurement condition alongside any voltage value used in an experiment report.

## Current and power

When voltage and current are measured simultaneously under the same load:

`Power (µW) = Voltage (V) × Current (µA)`

The unit conversion works directly because volts multiplied by microamperes gives microwatts.

## Voltage reversal

A negative measured cell voltage can indicate reversal relative to the defined measurement polarity. Confirm wiring polarity and measurement connections before classifying a cell as reversing. A small positive voltage may indicate low output, but it is not voltage reversal.

## Demo data caveat

The repository contains hand-authored sample values for UI demonstration. They are not raw sensor readings, and the monitoring history is not a validated per-cell experimental time series. Do not cite these values as measured research results.
