import React, {
    useEffect,
    useState,
} from "react";

import "../../../components/common/CommonForm.css";
import "../../../utils/validation.css";

import {
    validateRequired,
} from "../../../utils/validation";

import {
    SaveButton,
    CancelButton,
    CloseButton,
} from "../../../components/buttons";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { fetchStates } from "../../../store/slices/stateSlice";
import { fetchOccupations } from "../../../store/slices/occupationSlice";
import { fetchBranches } from "../../../store/slices/branchSlice";
import { useSwaggerEntity } from "../../../store/useSwaggerEntity";


const MemberForm = ({
    data,
    onSave,
    onClose,
}) => {


    //initial value for form as object 'formData'
    const [formData, setFormData] = useState({
        // memberName: "",
        // husbandName: "",
        // fatherName: "",
        // motherName: "",
        // stateId: "",
        // districtId: "",
        // gender: "",
        // dob: "",
        // mobileNumber: "",
        // address: "",
        // city: "",
        // branchId: "1",
        // memberSince: "",
        // occupationId: "",
        // kycType: "Aadhaar",
        // kycNumber: "",
        // kycType2: "",
        // kycNumber2: "",
        // kycType3: "",
        // kycNumber3: "",
        // nomineeName: "",
        // nomineeRelationId: "",
        // status: "ACTIVE",

        memberName: "Member 1",
        husbandName: "Husband 1",
        fatherName: "Father 1",
        motherName: "Mother 1",
        stateId: "1",
        districtId: "1",
        gender: "Female",
        dob: "2004-01-01",
        mobileNumber1: "9876543210",
        //mobileNumber2: "9876543212",
        address: "123 Dummy Street, Locality 1",
        city: "City 1",
        branchId: "1",
        memberSince: "2026-01-01",
        occupationId: "1",
        kycType: "Aadhaar",
        kycNumber: "123412345689",
        kycType2: "PAN",
        panNumber: "CJMPG0387H",
        // kycType3: "Voter ID",
        // kycNumber3: "VOT1234567",
        nomineeName: "Nominee 1",
        nomineeRelationId: "1",
        accountNumber: '1111',
        ifscCode: '2222',
        bankName: '33333',
        status: "ACTIVE",

    });


    // =====================================================
    // ERRORS
    // =====================================================

    const [errors, setErrors] = useState({});

    const dispatch = useAppDispatch();
    const { items: states } = useAppSelector((store) => store.stateMaster);
    const {
        items: occupations,
        loading: occupationsLoading
    } = useAppSelector(
        (store) => store.occupationMaster
    );
    const { items: branches, loading: branchesLoading } = useAppSelector(
        (store) => store.branch
    );
    const { items: districtItems } = useSwaggerEntity("district");

    useEffect(() => {
        dispatch(fetchStates());
        dispatch(fetchBranches());
        dispatch(fetchOccupations());
    }, [dispatch]);

    // =====================================================
    // EDIT
    // =====================================================

    useEffect(() => {

        if (data) {

            setFormData({

                memberName:
                    data.memberName || "",

                husbandName:
                    data.husbandName || "",

                fatherName:
                    data.fatherName || "",

                motherName:
                    data.motherName || "",

                // stateId:
                //     data.stateId ?? data.stateId ?? "1",

                // districtId:
                //     data.districtId ?? data.districtId ?? "",
                stateId: data.stateId != null
                    ? String(data.stateId)
                    : "",

                districtId: data.districtId != null
                    ? String(data.districtId)
                    : "",

                gender:
                    data.gender || "",

                dob:
                    (data.dob || data.dob || "").toString().slice(0, 10),

                mobileNumber1:
                    data.mobileNumber1 || "",

                address:
                    data.address || "",

                city:
                    data.city || data.city || "",

                branchId:
                    data.branchId != null && data.branchId !== ""
                        ? String(data.branchId)
                        : "1",

                memberSince:
                    data.memberSince || "",

                occupationId:
                    data.occupationId || "1",

                kycType:
                    data.kycType || "Aadhaar",

                kycNumber:
                    data.kycNumber || data.aadhaarNumber || data.panNumber || "",

                panNumber:
                    data.panNumber || "",

                nomineeName:
                    data.nomineeName || "",

                nomineeRelationId:
                    data.nomineeRelationId || "",

                bankName: data.bankName || "",

                ifscCode: data.ifscCode || "",

                accountNumber: data.accountNumber || '',

                status:
                    data.status === true ||
                        String(data.status || "").toUpperCase() === "ACTIVE"
                        ? "ACTIVE"
                        : data.status === false ||
                            String(data.status || "").toUpperCase() === "INACTIVE"
                            ? "INACTIVE"
                            : "ACTIVE",

            });

        } else {

            setFormData((previous) => ({

                ...previous,

                memberSince:
                    new Date()
                        .toISOString()
                        .split("T")[0],
            }));
        }

    }, [data]);

    //temporary code
    useEffect(() => {
        console.log("EDIT MEMBER:", data);
        console.log("FORM STATE ID:", formData.stateId);
        console.log("FORM DISTRICT ID:", formData.districtId);
        console.log("STATES:", states);
        console.log("FILTERED DISTRICTS:", districts);
    }, [data, formData.stateId, formData.districtId, states, districtItems]);
    // =====================================================
    // CHANGE
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value,
        } = e.target;


        setFormData((previous) => ({

            ...previous,

            [name]: value,

            ...(name === "stateId" || name === "state"
                ? {
                    districtId: "",
                    city: "",
                }
                : {}),

            stateId: name === "stateId" ? value : formData.stateId,
            districtId: name === "districtId" ? value : formData.districtId,
            dob: name === "dob" ? value : formData.dob,

        }));

        console.log('Form data updated in handleChange:', {
            ...formData,
            [name]: value,
        });


        if (errors[name]) {

            setErrors((previous) => ({

                ...previous,

                [name]: "",

            }));

        }

    };


    // =====================================================
    // VALIDATION
    // =====================================================

    const validateForm = () => {

        // const requiredFields = [
        //     { name: "memberName", label: "Member Name", },
        //     { name: "husbandName", label: "Husband Name", },
        //     { name: "stateId", label: "State", },
        //     { name: "districtId", label: "District", },
        //     { name: "fatherName", label: "Father/Husband Name", },
        //     { name: "gender", label: "Gender", },
        //     { name: "dob", label: "Date of Birth", },
        //     { name: "mobileNumber", label: "Mobile Number", },
        //     { name: "address", label: "Address", },
        //     { name: "city", label: "Village/City", },
        //     { name: "kycType", label: "KYC Type", },
        //     { name: "kycNumber", label: "KYC Number", },
        //     { name: "status", label: "Status", },

        // ];
        const requiredFields = [
            { name: "memberName", label: "Member Name" },
            { name: "husbandName", label: "Husband Name" },
            { name: "stateId", label: "State" },
            { name: "districtId", label: "District" },
            { name: "fatherName", label: "Father/Husband Name" },
            { name: "gender", label: "Gender" },
            { name: "dob", label: "Date of Birth" },
            { name: "mobileNumber1", label: "Mobile Number" },
            { name: "address", label: "Address" },
            { name: "city", label: "Village/City" },
            { name: "kycType", label: "KYC Type" },
            { name: "kycNumber", label: "KYC Number" },
            { name: "status", label: "Status" },
        ];

        const validationErrors = validateRequired(formData, requiredFields);

        // =================================================
        // MOBILE VALIDATION
        // =================================================

        if (formData.mobileNumber1 && !/^[0-9]{10}$/.test(formData.mobileNumber1)) {
            validationErrors.mobileNumber1 = "Mobile number must be 10 digits";
        }

        // =================================================
        // DATE VALIDATION
        // =================================================

        if (formData.dob && new Date(formData.dob) > new Date()) {
            validationErrors.dob = "Date of birth cannot be future date";
        }


        // =================================================
        // KYC VALIDATION
        // =================================================

        if (
            formData.kycType === "Aadhaar" &&
            formData.kycNumber &&
            !/^[0-9]{12}$/.test(formData.kycNumber)
        ) {
            validationErrors.kycNumber = "Aadhaar number must be 12 digits";
        }

        if (
            formData.kycType2 === "PAN" &&
            formData.panNumber &&
            !/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/.test(formData.panNumber)
        ) {
            validationErrors.panNumber = "Enter valid PAN number";
        }

        // =================================================
        // LOG EACH VALIDATION ERROR
        // =================================================
        const errorKeys = Object.keys(validationErrors);
        if (errorKeys.length > 0) {
            console.group("Form Validation Failed");
            errorKeys.forEach((field) => {
                console.log(`❌ ${field}:`, validationErrors[field], "| Current value:", formData[field]);
            });
            console.groupEnd();
        }

        setErrors(validationErrors);

        return (Object.keys(validationErrors).length === 0);
    };


    // =====================================================
    // SUBMIT
    // =====================================================

    const handleSubmit = (e) => {

        e.preventDefault();

        if (!validateForm()) {
            return;
        }


        // onSave({

        //     ...formData,

        //     loanExist:
        //         data?.loanExist || "No",

        //     staff:
        //         data?.staff || "",

        // });
        const payload = {
            // ...formData,
            // stateId: Number(formData.stateId),
            // districtId: Number(formData.districtId),
            // loanExist: data?.loanExist || "No",
            // staff: data?.staff || "",

            branchId: Number(formData.branchId),


            memberName: formData.memberName,
            dob: formData.dob,
            gender: formData.gender,
            occupationId: Number(formData.occupationId),

            fatherName: formData.fatherName,
            motherName: formData.motherName,
            husbandName: formData.husbandName,

            address: formData.address,
            city: formData.city,
            mobileNumber1: formData.mobileNumber1,
            mobileNumber2: formData.mobileNumber2,

            aadhaarNumber: formData.kycNumber,
            panNumber: formData.panNumber,

            nomineeName: formData.nomineeName,
            nomineeRelationId: Number(formData.nomineeRelationId),

            stateId: Number(formData.stateId),
            districtId: Number(formData.districtId),

            accountNumber: formData.accountNumber,
            ifscCode: formData.ifscCode,
            bankName: formData.bankName,


            groupId: Number(formData.groupId)
        };

        console.log("MEMBER UPDATE PAYLOAD:", payload);

        onSave(payload);

    };


    // =====================================================
    // DISTRICTS
    // =====================================================

    // const districts = districtItems.filter((item) => {
    //     if (!formData.stateId) return false;
    //     return String(item.stateId) === String(formData.stateId);
    // });

    const districts = districtItems.filter((item) => {
        if (!formData.stateId) return false;
        return String(item.stateId) === String(formData.stateId);
    });


    // =====================================================
    // JSX
    // =====================================================

    return (

        <div
            className="common-modal"
        >

            <div
                className="common-modal-content member-form-modal"
            >


                {/* =================================================
                    HEADER
                ================================================= */}

                <div className="common-modal-header">

                    <h2>

                        {data
                            ? "EDIT MEMBER"
                            : "ADD NEW MEMBER"
                        }

                    </h2>


                    <CloseButton
                        onClick={onClose}
                    />

                </div>


                {/* =================================================
                    FORM
                ================================================= */}

                <form
                    className="common-form member-form"
                    onSubmit={handleSubmit}
                >


                    {/* =================================================
                        PERSONAL DETAILS
                    ================================================= */}

                    <div className="member-form-section">

                        <div className="member-section-title">

                            PERSONAL DETAILS

                        </div>


                        <div className="member-form-grid">


                            {/* MEMBER ID */}

                            <div className="common-form-group">

                                <label>
                                    Member ID
                                </label>

                                <input
                                    type="text"
                                    value={
                                        data?.memberId ||
                                        "Auto"
                                    }
                                    disabled
                                />

                            </div>


                            {/* MEMBER NAME */}

                            <div className="common-form-group">

                                <label>
                                    Member Name
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="memberName"
                                    placeholder="Enter member name"
                                    value={
                                        formData.memberName
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className={
                                        errors.memberName
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.memberName && (

                                    <small className="error-text">
                                        {errors.memberName}
                                    </small>

                                )}

                            </div>

                            {/* HUSBAND NAME */}

                            <div className="common-form-group">

                                <label>
                                    Husband Name
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="husbandName"
                                    placeholder="Enter Husband name"
                                    value={
                                        formData.husbandName
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className={
                                        errors.husbandName
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.husbandName && (

                                    <small className="error-text">
                                        {errors.husbandName}
                                    </small>

                                )}

                            </div>

                            {/* FATHER */}

                            <div className="common-form-group">

                                <label>
                                    Father Name
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="fatherName"
                                    placeholder="Enter father/husband name"
                                    value={
                                        formData.fatherName
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className={
                                        errors.fatherName
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.fatherName && (

                                    <small className="error-text">
                                        {errors.fatherName}
                                    </small>

                                )}

                            </div>

                            {/* MOTHER */}

                            <div className="common-form-group">

                                <label>
                                    Mother Name
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="motherName"
                                    placeholder="Enter mother/husband name"
                                    value={
                                        formData.motherName
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className={
                                        errors.motherName
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.motherName && (

                                    <small className="error-text">
                                        {errors.motherName}
                                    </small>

                                )}

                            </div>

                            {/* GENDER */}

                            <div className="common-form-group">

                                <label>
                                    Gender
                                    <span>*</span>
                                </label>

                                <select
                                    name="gender"
                                    value={
                                        formData.gender
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className={
                                        errors.gender
                                            ? "error-input"
                                            : ""
                                    }
                                >

                                    <option value="">
                                        Select Gender
                                    </option>

                                    <option value="Male">
                                        Male
                                    </option>

                                    <option value="Female">
                                        Female
                                    </option>

                                    <option value="Other">
                                        Other
                                    </option>

                                </select>

                                {errors.gender && (

                                    <small className="error-text">
                                        {errors.gender}
                                    </small>

                                )}

                            </div>


                            {/* DOB */}

                            <div className="common-form-group">

                                <label>
                                    Date of Birth
                                    <span>*</span>
                                </label>

                                <input
                                    type="date"
                                    name="dob"
                                    value={
                                        formData.dob
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className={
                                        errors.dob
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.dob && (

                                    <small className="error-text">
                                        {errors.dob}
                                    </small>

                                )}

                            </div>


                            {/* MOBILE */}

                            <div className="common-form-group">

                                <label>
                                    Mobile Number
                                    <span>*</span>
                                </label>

                                <input
                                    type="tel"
                                    name="mobileNumber1"
                                    maxLength="10"
                                    placeholder="Enter 10 digit mobile number"
                                    value={
                                        formData.mobileNumber1
                                    }
                                    onChange={(e) => {

                                        const value =
                                            e.target.value
                                                .replace(
                                                    /\D/g,
                                                    ""
                                                );

                                        handleChange({
                                            target: {
                                                name:
                                                    "mobileNumber1",
                                                value,
                                            },
                                        });

                                    }}
                                    className={
                                        errors.mobileNumber1
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.mobileNumber1 && (

                                    <small className="error-text">
                                        {errors.mobileNumber1}
                                    </small>

                                )}

                            </div>

                        </div>

                    </div>


                    {/* =================================================
                        ADDRESS
                    ================================================= */}

                    <div className="member-form-section">

                        <div className="member-section-title">

                            ADDRESS

                        </div>


                        <div className="member-form-grid">


                            {/* ADDRESS */}

                            <div className="common-form-group member-full-width">

                                <label>
                                    Address
                                    <span>*</span>
                                </label>

                                <textarea
                                    name="address"
                                    rows="3"
                                    placeholder="Enter complete address"
                                    value={
                                        formData.address
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className={
                                        errors.address
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.address && (

                                    <small className="error-text">
                                        {errors.address}
                                    </small>

                                )}

                            </div>


                            {/* STATE */}

                            <div className="common-form-group">

                                <label>
                                    State
                                    <span>*</span>
                                </label>

                                <select
                                    name="stateId"
                                    value={formData.stateId}
                                    onChange={handleChange}
                                    className={errors.stateId ? "error-input" : ""}
                                >
                                    <option value="">Select State</option>

                                    {states.map((state) => {
                                        const stateId = state.stateId ?? state.id;

                                        return (
                                            <option
                                                key={stateId}
                                                value={String(stateId)}
                                            >
                                                {state.stateName || state.name}
                                            </option>
                                        );
                                    })}
                                </select>

                                {errors.stateId && (
                                    <small className="error-text">
                                        {errors.stateId}
                                    </small>
                                )}

                            </div>


                            {/* DISTRICT */}

                            <div className="common-form-group">

                                <label>
                                    District
                                    <span>*</span>
                                </label>

                                {/* <select
                                    name="districtId"
                                    value={
                                        formData.districtId
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    disabled={
                                        !formData.state
                                    }
                                    className={
                                        errors.districtId
                                            ? "error-input"
                                            : ""
                                    }
                                >

                                    <option value="">
                                        Select District
                                    </option>

                                    {districts.map((district) => {
                                        const districtId = district.id ?? district.districtId;
                                        return (
                                            <option
                                                key={districtId}
                                                value={districtId}
                                            >
                                                {district.name || district.districtName}
                                            </option>
                                        );
                                    })}

                                </select>

                                {errors.district && (

                                    <small className="error-text">
                                        {errors.districtId}
                                    </small>

                                )} */}
                                <select
                                    name="districtId"
                                    value={formData.districtId}
                                    onChange={handleChange}
                                    disabled={!formData.stateId}
                                    className={errors.districtId ? "error-input" : ""}
                                >
                                    <option value="">Select District</option>

                                    {districts.map((district) => {
                                        const districtId = district.id ?? district.districtId;

                                        return (
                                            <option
                                                key={districtId}
                                                value={String(districtId)}
                                            >
                                                {district.name || district.districtName}
                                            </option>
                                        );
                                    })}
                                </select>

                                {errors.districtId && (
                                    <small className="error-text">
                                        {errors.districtId}
                                    </small>
                                )}

                            </div>


                            {/* VILLAGE */}

                            <div className="common-form-group">

                                <label>
                                    Village/City
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="city"
                                    placeholder="Enter village/city"
                                    value={
                                        formData.city
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className={
                                        errors.city
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.city && (

                                    <small className="error-text">
                                        {errors.city}
                                    </small>

                                )}

                            </div>

                        </div>

                    </div>


                    {/* =================================================
                        MEMBERSHIP
                    ================================================= */}

                    <div className="member-form-section">

                        <div className="member-section-title">

                            MEMBERSHIP

                        </div>


                        <div className="member-form-grid">


                            {/* BRANCH */}

                            <div className="common-form-group">

                                <label>
                                    Branch
                                </label>

                                <select
                                    name="branchId"
                                    value={formData.branchId}
                                    onChange={handleChange}
                                    disabled={branchesLoading}
                                    className={
                                        errors.branchId
                                            ? "error-input"
                                            : ""
                                    }
                                >
                                    <option value="">
                                        {branchesLoading
                                            ? "Loading branches..."
                                            : branches.length
                                                ? "Select Branch"
                                                : "No branches available"}
                                    </option>
                                    {branches.map((branch) => {
                                        const id = branch.branchId ?? branch.id;
                                        return (
                                            <option key={id} value={String(id)}>
                                                {branch.branchName ||
                                                    branch.name ||
                                                    `Branch ${id}`}
                                            </option>
                                        );
                                    })}
                                </select>

                                {errors.branchId && (
                                    <small className="error-text">
                                        {errors.branchId}
                                    </small>
                                )}

                            </div>


                            {/* MEMBER SINCE */}

                            <div className="common-form-group">

                                <label>
                                    Member Since
                                </label>

                                <input
                                    type="text"
                                    value={
                                        formData.memberSince ||
                                        "Auto"
                                    }
                                    disabled
                                />

                            </div>


                            {/* OCCUPATION */}

                            <div className="common-form-group">

                                <label>
                                    Occupation
                                    <span>*</span>
                                </label>

                                <select
                                    name="occupationId"
                                    value={
                                        formData.occupationId
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className={
                                        errors.occupationId
                                            ? "error-input"
                                            : ""
                                    }
                                >

                                    <option value="">
                                        {occupationsLoading
                                            ? "Loading occupations..."
                                            : occupations.length
                                                ? "Select Occupation"
                                                : "No occupations available"}
                                    </option>

                                    {occupations.map((occupation) => {
                                        const id = occupation.occupationId ?? occupation.id;

                                        return (
                                            <option
                                                key={id}
                                                value={String(id)}
                                            >
                                                {occupation.occupationName || occupation.name}
                                            </option>
                                        );
                                    })}

                                </select>

                                {errors.occupationId && (

                                    <small className="error-text">
                                        {errors.occupationId}
                                    </small>

                                )}

                            </div>

                        </div>

                    </div>


                    {/* =================================================
                        KYC
                    ================================================= */}

                    <div className="member-form-section">

                        <div className="member-section-title">

                            KYC

                        </div>


                        <div className="member-form-grid">


                            {/* KYC TYPE */}

                            <div className="common-form-group">

                                <label>
                                    KYC Type
                                    <span>*</span>
                                </label>

                                <select
                                    name="kycType"
                                    value={
                                        formData.kycType
                                    }
                                    onChange={
                                        handleChange
                                    }
                                >

                                    <option value="Aadhaar">
                                        Aadhaar
                                    </option>

                                    {/*
                                    <option value="PAN">
                                        PAN
                                    </option>

                                    <option value="Voter ID">
                                        Voter ID
                                    </option>

                                    <option value="Driving License">
                                        Driving License
                                    </option>
                                    */}

                                </select>

                            </div>


                            {/* KYC NUMBER */}

                            <div className="common-form-group">

                                <label>
                                    KYC Number
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="kycNumber"
                                    placeholder="Enter KYC number"
                                    value={
                                        formData.kycNumber
                                    }
                                    onChange={(e) => {

                                        handleChange({
                                            target: {
                                                name:
                                                    "kycNumber",
                                                value:
                                                    formData.kycType ===
                                                        "PAN"
                                                        ? e.target.value
                                                            .toUpperCase()
                                                        : e.target.value,
                                            },
                                        });

                                    }}
                                    className={
                                        errors.kycNumber
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.kycNumber && (

                                    <small className="error-text">
                                        {errors.kycNumber}
                                    </small>

                                )}

                            </div>

                            {/* KYC TYPE 2 */}

                            <div className="common-form-group">

                                <label>
                                    KYC Type 2
                                    <span></span>
                                </label>

                                <select
                                    name="kycType2"
                                    value={
                                        formData.kycType2
                                    }
                                    onChange={
                                        handleChange
                                    }
                                >

                                    {/* <option value="Aadhaar">
                                        Aadhaar
                                    </option> */}

                                    <option value="PAN">
                                        PAN
                                    </option>

                                    {/* <option value="Voter ID">
                                        Voter ID
                                    </option>

                                    <option value="Driving License">
                                        Driving License
                                    </option> */}

                                </select>

                            </div>


                            {/* KYC NUMBER 2 */}

                            <div className="common-form-group">

                                <label>
                                    KYC Number 2
                                    <span></span>
                                </label>

                                <input
                                    type="text"
                                    name="panNumber"
                                    placeholder="Enter KYC number"
                                    value={
                                        formData.panNumber
                                    }
                                    onChange={(e) => {

                                        handleChange({
                                            target: {
                                                name:
                                                    "panNumber",
                                                value:
                                                    formData.kycType2 ===
                                                        "PAN"
                                                        ? e.target.value
                                                            .toUpperCase()
                                                        : e.target.value,
                                            },
                                        });

                                    }}
                                    className={
                                        errors.panNumber
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.panNumber && (

                                    <small className="error-text">
                                        {errors.panNumber}
                                    </small>

                                )}

                            </div>

                            {/* KYC TYPE 3 */}

                            <div className="common-form-group" style={{ display: "none" }}>

                                <label>
                                    KYC Type 3
                                    <span></span>
                                </label>

                                <select
                                    name="kycType3"
                                    value={
                                        formData.kycType3
                                    }
                                    onChange={
                                        handleChange
                                    }
                                >

                                    <option value="Aadhaar">
                                        Aadhaar
                                    </option>

                                    <option value="PAN">
                                        PAN
                                    </option>

                                    <option value="Voter ID">
                                        Voter ID
                                    </option>

                                    <option value="Driving License">
                                        Driving License
                                    </option>

                                </select>

                            </div>


                            {/* KYC NUMBER 3 */}

                            <div className="common-form-group" style={{ display: "none" }}>

                                <label>
                                    KYC Number 3
                                    <span></span>
                                </label>

                                <input
                                    type="text"
                                    name="kycNumber3"
                                    placeholder="Enter KYC number"
                                    value={
                                        formData.kycNumber3
                                    }
                                    onChange={(e) => {

                                        handleChange({
                                            target: {
                                                name:
                                                    "kycNumber3",
                                                value:
                                                    formData.kycType3 ===
                                                        "PAN"
                                                        ? e.target.value
                                                            .toUpperCase()
                                                        : e.target.value,
                                            },
                                        });

                                    }}
                                    className={
                                        errors.kycNumber3
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.kycNumber3 && (

                                    <small className="error-text">
                                        {errors.kycNumber3}
                                    </small>

                                )}

                            </div>

                        </div>

                    </div>

                    {/* =================================================
                        ACCOUNT
                    ================================================= */}

                    <div className="member-form-section">

                        <div className="member-section-title">

                            ACCOUNT DETAIL

                        </div>


                        <div className="member-form-grid">

                            {/* ACCOUNT NUMBER */}

                            <div className="common-form-group">

                                <label>
                                    ACCOUNT NUMBER
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="accountNumber"
                                    placeholder="Enter Account Number"
                                    value={
                                        formData.accountNumber
                                    }
                                    onChange={handleChange}
                                    className={
                                        errors.accountNumber
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.accountNumber && (

                                    <small className="error-text">
                                        {errors.accountNumber}
                                    </small>

                                )}

                            </div>


                            {/* IFSC CODE */}

                            <div className="common-form-group">

                                <label>
                                    IFSC CODE
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="ifscCode"
                                    placeholder="Enter IFSC CODE"
                                    value={
                                        formData.ifscCode
                                    }
                                    onChange={handleChange}
                                    className={
                                        errors.ifscCode
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.ifscCode && (

                                    <small className="error-text">
                                        {errors.ifscCode}
                                    </small>

                                )}

                            </div>

                            {/* BANK NAME */}

                            <div className="common-form-group">

                                <label>
                                    BANK NAME
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="bankName"
                                    placeholder="Enter Bank Name"
                                    value={
                                        formData.bankName
                                    }
                                    onChange={handleChange}
                                    className={
                                        errors.bankName
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.bankName && (

                                    <small className="error-text">
                                        {errors.bankName}
                                    </small>

                                )}

                            </div>

                        </div>


                    </div>

                    {/* =================================================
                        NOMINEE
                    ================================================= */}

                    <div className="member-form-section">

                        <div className="member-section-title">

                            NOMINEE

                        </div>


                        <div className="member-form-grid">


                            {/* NOMINEE NAME */}

                            <div className="common-form-group">

                                <label>
                                    Nominee Name
                                    <span>*</span>
                                </label>

                                <input
                                    type="text"
                                    name="nomineeName"
                                    placeholder="Enter nominee name"
                                    value={
                                        formData.nomineeName
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className={
                                        errors.nomineeName
                                            ? "error-input"
                                            : ""
                                    }
                                />

                                {errors.nomineeName && (

                                    <small className="error-text">
                                        {errors.nomineeName}
                                    </small>

                                )}

                            </div>


                            {/* RELATION */}

                            <div className="common-form-group">

                                <label>
                                    Relation
                                    <span>*</span>
                                </label>

                                <select
                                    name="nomineeRelationId"
                                    value={
                                        formData.nomineeRelationId
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className={
                                        errors.nomineeRelationId
                                            ? "error-input"
                                            : ""
                                    }
                                >

                                    <option value="">
                                        Select Relation
                                    </option>

                                    <option value="1">
                                        Father
                                    </option>

                                    <option value="2">
                                        Mother
                                    </option>

                                    <option value="3">
                                        Husband
                                    </option>

                                    <option value="4">
                                        Wife
                                    </option>

                                    <option value="5">
                                        Brother
                                    </option>

                                    <option value="6">
                                        Sister
                                    </option>

                                    <option value="7">
                                        Son
                                    </option>

                                    <option value="8">
                                        Daughter
                                    </option>

                                </select>

                                {errors.nomineeRelationId && (

                                    <small className="error-text">
                                        {errors.nomineeRelationId}
                                    </small>

                                )}

                            </div>

                        </div>

                    </div>


                    {/* =================================================
                        STATUS
                    ================================================= */}

                    <div className="member-form-section">

                        <div className="member-section-title">

                            STATUS

                        </div>


                        <div className="member-form-grid">


                            <div className="common-form-group">

                                <label>
                                    Status
                                </label>

                                <select
                                    name="status"
                                    value={
                                        formData.status
                                    }
                                    onChange={
                                        handleChange
                                    }
                                >

                                    <option value="ACTIVE">
                                        Active
                                    </option>

                                    <option value="INACTIVE">
                                        Inactive
                                    </option>

                                </select>

                            </div>

                        </div>

                    </div>


                    {/* =================================================
                        BUTTONS
                    ================================================= */}

                    <div className="common-form-buttons member-form-buttons">

                        <SaveButton
                            type="submit"
                            text={
                                data
                                    ? "Update"
                                    : "Save"
                            }
                        />

                        <CancelButton
                            type="button"
                            text="Cancel"
                            onClick={onClose}
                        />

                    </div>


                </form>

            </div >

        </div >

    );

};


export default MemberForm;