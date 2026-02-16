// add-mrn-form-edit-mrn.test.js
import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AddMrnFormEditMrn from "./add-mrn-form-edit-mrn";

const mockConstants = {
  regionAll: [{ value: "R1", label: "Region 1" }],
  prefixOptions: [{ value: "P1", label: "Prefix 1" }],
  errorMessages: {
    mrnEmptyHeader: "MRN field cannot be empty",
    mrnAlreadyAddedText: "MRN already added",
  },
};

jest.mock("../../constants", () => ({
  constants: () => mockConstants,
}));

describe("AddMrnFormEditMrn Component", () => {
  const defaultProps = {
    mrn: { patient: { mRNBaseData: { memberId: "123", Region: "R1", LocationCode: "P1" }, firstnm: "John" } },
    handleRegionEditChange: jest.fn(),
    handlePrefixEditChange: jest.fn(),
    prefixEditParam: "P1",
    editMrnId: { memberId: "123", Region: "R1", LocationCode: "P1" },
    getEditMrn: jest.fn(),
    setErr: jest.fn(),
    wrapperLogTryCatch: jest.fn((fn, ...args) => fn(...args)),
    editMrnform: jest.fn(),
    idx: "form-1",
    isMrnEdit: true,
    isEditProcessing: false,
    isEditMrnAlreadyAdded: false,
    isEditMrnFieldEmpty: false,
    storeId: "store-1",
    sessionID: "session-1",
    posReferenceId: "pos-1",
  };

  it("renders the form when isMrnEdit is true", () => {
    render(<AddMrnFormEditMrn {...defaultProps} />);
    expect(screen.getByPlaceholderText("Region")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Prefix")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Enter member Id")).toBeInTheDocument();
  });

  it("calls handleRegionEditChange on region select change", () => {
    render(<AddMrnFormEditMrn {...defaultProps} />);
    const select = screen.getByPlaceholderText("Region");
    fireEvent.change(select, { target: { value: "R1" } });
    expect(defaultProps.handleRegionEditChange).toHaveBeenCalled();
  });

  it("calls handlePrefixEditChange on prefix input change", () => {
    render(<AddMrnFormEditMrn {...defaultProps} />);
    const prefixInput = screen.getByPlaceholderText("Prefix");
    fireEvent.change(prefixInput, { target: { value: "P1" } });
    expect(defaultProps.handlePrefixEditChange).toHaveBeenCalled();
  });

  it("calls getEditMrn on form submit", () => {
    render(<AddMrnFormEditMrn {...defaultProps} />);
    const form = screen.getByRole("form");
    fireEvent.submit(form);
    expect(defaultProps.getEditMrn).toHaveBeenCalled();
  });

  it("shows error when MRN field is empty", () => {
    render(<AddMrnFormEditMrn {...defaultProps} isEditMrnFieldEmpty />);
    expect(screen.getByText(mockConstants.errorMessages.mrnEmptyHeader)).toBeInTheDocument();
  });

  it("shows error when MRN already added", () => {
    render(<AddMrnFormEditMrn {...defaultProps} isEditMrnAlreadyAdded />);
    expect(screen.getByText(mockConstants.errorMessages.mrnAlreadyAddedText)).toBeInTheDocument();
  });

  it("shows loading spinner when isEditProcessing is true", () => {
    render(<AddMrnFormEditMrn {...defaultProps} isEditProcessing />);
    expect(screen.getByRole("img", { hidden: true })).toBeInTheDocument(); // svg
  });

  it("handles keyboard Enter key", () => {
    render(<AddMrnFormEditMrn {...defaultProps} />);
    const input = screen.getByPlaceholderText("Enter member Id");
    fireEvent.keyDown(input, { key: "Enter", code: "Enter" });
    expect(defaultProps.getEditMrn).toHaveBeenCalled();
  });
});
